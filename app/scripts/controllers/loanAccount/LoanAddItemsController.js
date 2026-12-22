/*
 * Add collateral (pawn items), guarantors or co-borrowers to an existing loan  (#/loanaccount/:id/add/:kind).
 *
 * kind = collateral | guarantor | coborrower. The rows are the same as in the onboarding wizard (shared partials in
 * views/onboarding/partials). Allowed while the loan is pending approval, approved or active, which matches the
 * backend rules.
 *
 * Everything is saved in ONE call: POST /batches?enclosingTransaction=true, so a new guarantor/co-borrower client and
 * its link to the loan are created together or not at all. Order: new party client (+ its ID as a leaf) -> link -> next.
 */
(function (module) {
    mifosX.controllers = _.extend(module, {
        LoanAddItemsController: function (scope, rootScope, routeParams, resourceFactory, location, dateFilter, $q) {

            var GUARANTOR_TYPE_CUSTOMER = 1;
            var CLIENT_STATUS_ACTIVE = 300;
            var ROLLBACK_PREFIX = 'Transaction is being rolled back. First erroneous request:';
            var KINDS = {
                collateral: {title: 'label.button.addcollateral', icon: 'fa-diamond', permission: 'CREATE_COLLATERAL', tab: 'pawnitems'},
                guarantor: {title: 'label.button.addguarantor', icon: 'fa-shield', permission: 'CREATE_GUARANTOR', list: 'guarantors', tab: 'guarantors'},
                coborrower: {title: 'label.button.addcoborrower', icon: 'fa-handshake-o', permission: 'CREATE_LOANCOBORROWER', list: 'coBorrowers', tab: 'coborrowers'}
            };

            scope.loanId = routeParams.id;
            scope.kind = KINDS[routeParams.kind] ? routeParams.kind : 'collateral';
            scope.cfg = KINDS[scope.kind];
            scope.partyList = scope.cfg.list || null;     // drives the shared party partial (ng-repeat="list in [partyList]")

            scope.ob = {collaterals: [], guarantors: [], coBorrowers: []};
            scope.opt = {collateralTypes: [], documentTypes: []};
            scope.ui = {errors: [], serverError: null, submitting: false, open: {}, ready: false};
            scope.today = new Date();
            scope.loanTemplate = null;     // the collateral partial reads loanTemplate.currency.code
            scope.loanOpen = true;
            scope.canCreate = rootScope.hasPermission(scope.cfg.permission);
            // a new guarantor/co-borrower is a new client: needs the permission, and no maker-checker on it (ids are needed)
            scope.allowNewParty = rootScope.hasPermission('CREATE_CLIENT');

            var borrower = {clientId: null, officeId: null, staffId: null};
            var linkedClientIds = [];       // customers already guaranteeing / co-borrowing on this loan

            // ------------------------------------------------------------------ helpers (same rules as the wizard)
            function fmt(date) {
                return date ? dateFilter(date, scope.df) : undefined;
            }

            function startOfDay(d) {
                var x = new Date(d);
                x.setHours(0, 0, 0, 0);
                return x;
            }

            function num(v) {
                var n = parseFloat(v);
                return isNaN(n) ? null : n;
            }

            function findById(list, id) {
                return _.find(list || [], function (o) {
                    return o.id == id;
                });
            }

            // ------------------------------------------------------------------ load
            resourceFactory.LoanAccountResource.getLoanAccountDetails({loanId: scope.loanId}, function (loan) {
                scope.loan = loan;
                scope.loanTemplate = {currency: loan.currency};
                scope.loanOpen = !!(loan.status && (loan.status.pendingApproval || loan.status.waitingForDisbursal || loan.status.active));
                borrower.clientId = loan.clientId;
                if (loan.clientId) {
                    resourceFactory.clientResource.get({clientId: loan.clientId}, function (client) {
                        borrower.officeId = client.officeId;
                        borrower.staffId = client.staffId;
                        scope.ui.ready = true;
                    });
                } else {
                    scope.ui.ready = true;
                }
            });

            if (scope.kind === 'collateral') {
                // collateral types are the values of the "LoanCollateral" code (Admin > System > Codes)
                resourceFactory.loanResource.get({resourceType: 'template', templateType: 'collateral'}, function (data) {
                    scope.opt.collateralTypes = data.loanCollateralOptions || [];
                    if (scope.opt.collateralTypes.length > 0 && scope.ob.collaterals.length === 0) {
                        scope.addCollateral();
                    }
                });
            } else {
                resourceFactory.clientTemplateResource.get({staffInSelectedOfficeOnly: true}, function (data) {
                    scope.clientTemplate = data;
                });
                resourceFactory.clientIdenfierTemplateResource.get({clientId: 0}, function (data) {
                    scope.opt.documentTypes = data.allowedDocumentTypes || [];
                });
                if (scope.kind === 'guarantor') {
                    resourceFactory.guarantorResource.getAll({loanId: scope.loanId}, function (data) {
                        _.each(data || [], function (g) {
                            if (g.status && g.guarantorType && g.guarantorType.id === GUARANTOR_TYPE_CUSTOMER) {
                                linkedClientIds.push(g.entityId);
                            }
                        });
                    });
                } else {
                    resourceFactory.loanCoBorrowersResource.getAll({loanId: scope.loanId}, function (data) {
                        linkedClientIds = _.pluck(data || [], 'clientId');
                    });
                }
                // maker-checker on client creation parks the command without ids, so a new party could not be linked
                resourceFactory.configurationResource.get(function (data) {
                    var config = _.find(data.globalConfiguration || [], {name: 'maker-checker'});
                    if (!config || !config.enabled) {
                        return;
                    }
                    resourceFactory.permissionResource.get({makerCheckerable: true}, function (permissions) {
                        var selected = _.pluck(_.filter(permissions, {selected: true}), 'code');
                        if (_.contains(selected, 'CREATE_CLIENT') || _.contains(selected, 'CREATE_CLIENTIDENTIFIER')) {
                            scope.allowNewParty = false;
                            _.each(scope.ob[scope.partyList], function (row) {
                                row.mode = 'existing';
                            });
                        }
                    });
                });
                scope.ob[scope.partyList].push(newParty());
            }

            // ------------------------------------------------------------------ collateral rows (shared partial API)
            scope.addCollateral = function () {
                scope.ob.collaterals.push({
                    collateralTypeId: null, bookingAmount: null, evaluationAmount: null,
                    issuedOnDate: new Date(), expiredOnDate: null, description: ''
                });
            };
            scope.removeCollateral = function (index) {
                scope.ob.collaterals.splice(index, 1);
            };
            scope.collateralType = function (row) {
                return findById(scope.opt.collateralTypes, row.collateralTypeId);
            };
            scope.collateralTotal = function (field) {
                return _.reduce(scope.ob.collaterals, function (sum, row) {
                    return sum + (num(row[field]) || 0);
                }, 0);
            };

            // ------------------------------------------------------------------ party rows (shared partial API)
            function newParty() {
                return {
                    mode: 'existing', client: null,
                    firstname: '', lastname: '', genderId: null, dateOfBirth: null, mobileNo: '', idTypeId: null, idNumber: ''
                };
            }

            scope.addParty = function (list) {
                scope.ob[list].push(newParty());
            };
            scope.removeParty = function (list, index) {
                scope.ob[list].splice(index, 1);
            };
            // active customers matching name, account number, external id or mobile; never the borrower
            scope.searchClients = function (value) {
                var deferred = $q.defer();
                resourceFactory.globalSearch.search({query: value, resource: 'clients', exactMatch: false}, function (data) {
                    var found = _.filter(data || [], function (r) {
                        return r.entityType === 'CLIENT' && r.entityStatus && r.entityStatus.id === CLIENT_STATUS_ACTIVE
                            && r.entityId !== borrower.clientId;
                    });
                    deferred.resolve(_.map(found, function (r) {
                        return {id: r.entityId, displayName: r.entityName, accountNo: r.entityAccountNo, mobileNo: r.entityMobileNo, officeName: r.parentName};
                    }));
                }, function () {
                    deferred.resolve([]);
                });
                return deferred.promise;
            };
            scope.partyName = function (row) {
                if (row.mode === 'existing') {
                    return row.client ? row.client.displayName : '';
                }
                return ((row.firstname || '') + ' ' + (row.lastname || '')).trim();
            };

            // ------------------------------------------------------------------ validation (mirrors server rules)
            function validate() {
                var e = [];
                if (scope.kind === 'collateral') {
                    if (scope.ob.collaterals.length === 0) {
                        e.push('validation.msg.loanadd.norows');
                    }
                    _.each(scope.ob.collaterals, function (row) {
                        if (!row.collateralTypeId || !(num(row.bookingAmount) > 0) || !(num(row.evaluationAmount) > 0) || !row.issuedOnDate) {
                            e.push('validation.msg.onboarding.collateral.incomplete');
                        }
                        if (row.expiredOnDate && row.issuedOnDate && startOfDay(row.expiredOnDate) < startOfDay(row.issuedOnDate)) {
                            e.push('validation.msg.onboarding.collateral.expiry.before.issue');
                        }
                    });
                } else {
                    var rows = scope.ob[scope.partyList];
                    if (rows.length === 0) {
                        e.push('validation.msg.loanadd.norows');
                    }
                    var seen = [];
                    _.each(rows, function (row) {
                        if (row.mode === 'existing') {
                            if (!row.client || !row.client.id) {
                                e.push('validation.msg.onboarding.party.incomplete');
                            } else if (row.client.id === borrower.clientId) {
                                e.push('validation.msg.onboarding.party.isborrower');
                            } else if (_.contains(linkedClientIds, row.client.id)) {
                                e.push('validation.msg.loanadd.party.exists');
                            } else if (_.contains(seen, row.client.id)) {
                                e.push('validation.msg.onboarding.party.duplicate');
                            } else {
                                seen.push(row.client.id);
                            }
                        } else {
                            if (!row.firstname || !row.lastname) {
                                e.push('validation.msg.onboarding.party.incomplete');
                            }
                            if (!!row.idTypeId !== !!row.idNumber) {
                                e.push('validation.msg.onboarding.party.id.incomplete');
                            }
                            // new party clients are activated today, so the date of birth must be before today
                            if (row.dateOfBirth && startOfDay(row.dateOfBirth) >= startOfDay(new Date())) {
                                e.push('validation.msg.onboarding.dateofbirth.invalid');
                            }
                        }
                    });
                }
                return _.uniq(e);
            }

            // ------------------------------------------------------------------ batch
            function buildBatch() {
                var requests = [];
                var nextId = 0;
                var loanUrl = 'loans/' + scope.loanId;

                function add(relativeUrl, body, reference) {
                    nextId++;
                    var request = {requestId: nextId, relativeUrl: relativeUrl, method: 'POST', body: JSON.stringify(body)};
                    if (reference) {
                        request.reference = reference;
                    }
                    requests.push(request);
                    return nextId;
                }

                if (scope.kind === 'collateral') {
                    _.each(scope.ob.collaterals, function (row) {
                        var p = {
                            collateralTypeId: row.collateralTypeId,
                            bookingAmount: row.bookingAmount,
                            evaluationAmount: row.evaluationAmount,
                            issuedOnDate: fmt(row.issuedOnDate),
                            locale: scope.optlang.code,
                            dateFormat: scope.df
                        };
                        if (row.expiredOnDate) {
                            p.expiredOnDate = fmt(row.expiredOnDate);
                        }
                        if (row.description) {
                            p.description = row.description;
                        }
                        add(loanUrl + '/collaterals', p, null);
                    });
                    return requests;
                }

                // $ref[n] may only point at an ancestor, so new party clients and links form one chain
                var parent = null;
                _.each(scope.ob[scope.partyList], function (row) {
                    var clientId = row.mode === 'new' ? null : row.client.id;
                    if (row.mode === 'new') {
                        parent = add('clients', buildPartyClientPayload(row), parent);
                        clientId = '$ref[' + parent + '].clientId';
                        if (row.idTypeId && row.idNumber) {
                            // leaf off the new client: does not break the chain
                            add('clients/$.clientId/identifiers', {documentTypeId: row.idTypeId, documentKey: row.idNumber, status: 'Active'}, parent);
                        }
                    }
                    var body = scope.kind === 'guarantor'
                        ? {guarantorTypeId: GUARANTOR_TYPE_CUSTOMER, entityId: clientId, locale: scope.optlang.code, dateFormat: scope.df}
                        : {clientId: clientId, locale: scope.optlang.code, dateFormat: scope.df};
                    parent = add(loanUrl + (scope.kind === 'guarantor' ? '/guarantors' : '/coborrowers'), body, parent);
                });
                return requests;
            }

            // a new guarantor/co-borrower: short active client in the borrower's office, activated today
            function buildPartyClientPayload(row) {
                var today = fmt(new Date());
                var p = {
                    officeId: borrower.officeId,
                    legalFormId: 1,
                    firstname: row.firstname,
                    lastname: row.lastname,
                    active: true,
                    activationDate: today,
                    submittedOnDate: today,
                    locale: scope.optlang.code,
                    dateFormat: scope.df
                };
                if (borrower.staffId) {
                    p.staffId = borrower.staffId;
                }
                if (row.genderId) {
                    p.genderId = row.genderId;
                }
                if (row.mobileNo) {
                    p.mobileNo = row.mobileNo;
                }
                if (row.dateOfBirth) {
                    p.dateOfBirth = fmt(row.dateOfBirth);
                }
                return p;
            }

            // ------------------------------------------------------------------ submit
            scope.canSubmit = function () {
                return scope.canCreate && scope.loanOpen && scope.ui.ready && !scope.ui.submitting;
            };

            scope.submit = function () {
                scope.ui.serverError = null;
                scope.ui.errors = validate();
                if (scope.ui.errors.length > 0 || !scope.canSubmit()) {
                    return;
                }
                var requests = buildBatch();
                scope.ui.submitting = true;
                resourceFactory.batchResource.post({enclosingTransaction: true}, requests, function (responses) {
                    scope.ui.submitting = false;
                    var failed = _.find(responses, function (r) {
                        return r.statusCode !== 200;
                    });
                    if (!failed && responses.length === requests.length) {
                        // the loan page opens on the tab that shows what was just added (read once, then cleared)
                        rootScope.nextLoanDetailTab = {loanId: String(scope.loanId), tab: scope.cfg.tab};
                        location.path('/viewloanaccount/' + scope.loanId);
                        return;
                    }
                    scope.ui.serverError = {messages: extractMessages(culpritBody(failed))};
                }, function (response) {
                    scope.ui.submitting = false;
                    scope.ui.serverError = {messages: extractMessages(response && response.data)};
                });
            };

            scope.cancel = function () {
                location.path('/viewloanaccount/' + scope.loanId);
            };

            scope.dismissServerError = function () {
                scope.ui.serverError = null;
            };

            // enclosing-transaction failures come back as one response whose body embeds the first failed request
            function culpritBody(failed) {
                var culprit = failed;
                if (failed && typeof failed.body === 'string' && failed.body.indexOf(ROLLBACK_PREFIX) === 0) {
                    try {
                        culprit = JSON.parse(failed.body.substring(failed.body.indexOf('\n') + 1));
                    } catch (ignore) {
                        culprit = failed;
                    }
                }
                var body = culprit && culprit.body;
                if (typeof body === 'string') {
                    try {
                        body = JSON.parse(body);
                    } catch (ignore) {
                        body = {defaultUserMessage: body};
                    }
                }
                return body;
            }

            function extractMessages(body) {
                if (!body) {
                    return [{text: 'error.msg.onboarding.unexpected'}];
                }
                if (body.errors && body.errors.length > 0) {
                    return _.map(body.errors, function (err) {
                        return {text: err.defaultUserMessage || err.developerMessage, field: err.parameterName};
                    });
                }
                return [{text: body.defaultUserMessage || body.developerMessage || body.message}];
            }
        }
    });
    mifosX.ng.application.controller('LoanAddItemsController', ['$scope', '$rootScope', '$routeParams', 'ResourceFactory', '$location', 'dateFilter', '$q',
        mifosX.controllers.LoanAddItemsController]).run(function ($log) {
        $log.info("LoanAddItemsController initialized");
    });
}(mifosX.controllers || {}));
