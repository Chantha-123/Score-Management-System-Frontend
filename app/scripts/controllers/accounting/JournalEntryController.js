(function (module) {
    mifosX.controllers = _.extend(module, {
        JournalEntryController: function (scope, resourceFactory, location, dateFilter, $uibModal) {

            scope.formData = {};
            scope.formData.crAccounts = [{}];
            scope.formData.dbAccounts = [{}];
            scope.first = {};
            scope.errorcreditevent = false;
            scope.errordebitevent = false;
            scope.creditaccounttemplate = false;
            scope.debitaccounttemplate = false;
            scope.restrictDate = new Date();
            scope.showPaymentDetails = false;
            scope.glAccounts = [];
            scope.currencyGlAccounts = [];
            resourceFactory.accountCoaResource.getAllAccountCoas({manualEntriesAllowed: true, usage: 1, disabled: false}, function (data) {
                scope.glAccounts = data;
                filterAccountsByCurrency();
            });

            // GL accounts carry no currency; by naming convention each name ends with its currency code ("... – KHR" / "... – USD").
            var filterAccountsByCurrency = function () {
                var code = (scope.formData.currencyCode || '').toUpperCase();
                scope.currencyGlAccounts = !code ? [] : _.filter(scope.glAccounts, function (account) {
                    return (account.name || '').trim().toUpperCase().slice(-code.length) === code;
                });
            };

            // Changing currency drops debit/credit accounts that belong to another currency
            scope.$watch('formData.currencyCode', function (newCode, oldCode) {
                filterAccountsByCurrency();
                if (newCode === oldCode) {
                    return;
                }
                _.each(scope.formData.dbAccounts.concat(scope.formData.crAccounts), function (row) {
                    if (row.select && !_.findWhere(scope.currencyGlAccounts, {id: row.select.id})) {
                        delete row.select;
                    }
                });
            });

            // Live debit/credit totals (display only; the submitted payload is unchanged).
            // number-format keeps the model as digits plus at most one locale decimal separator.
            var toAmount = function (value) {
                if (value === undefined || value === null || value === '') {
                    return 0;
                }
                var amount = parseFloat(String(value).replace(/[^0-9.,\-]/g, '').replace(',', '.'));
                return isNaN(amount) ? 0 : amount;
            };
            var round = function (value) {
                return Math.round(value * 1000000) / 1000000;
            };
            var sumAmounts = function (rows, field) {
                return round(_.reduce(rows || [], function (sum, row) {
                    return sum + toAmount(row[field]);
                }, 0));
            };
            scope.journalTotals = {debit: 0, credit: 0, difference: 0, balanced: false};
            scope.$watch(function () {
                return _.pluck(scope.formData.dbAccounts, 'debitAmount').join('|') + '#' +
                    _.pluck(scope.formData.crAccounts, 'crAmount').join('|');
            }, function () {
                var debit = sumAmounts(scope.formData.dbAccounts, 'debitAmount');
                var credit = sumAmounts(scope.formData.crAccounts, 'crAmount');
                var difference = round(debit - credit);
                scope.journalTotals = {
                    debit: debit,
                    credit: credit,
                    difference: difference,
                    balanced: debit > 0 && difference === 0
                };
            });

            // Decimal places of the selected currency, for formatting the totals
            scope.currencyDecimals = function () {
                var currency = _.findWhere(scope.currencyOptions || [], {code: scope.formData.currencyCode});
                return currency && currency.decimalPlaces !== undefined && currency.decimalPlaces !== null ? currency.decimalPlaces : 2;
            };

            resourceFactory.paymentTypeResource.getAll( function (data) {
                scope.paymentTypes = data;
            });

            resourceFactory.currencyConfigResource.get({fields: 'selectedCurrencyOptions'}, function (data) {
                scope.currencyOptions = data.selectedCurrencyOptions;
                scope.formData.currencyCode = scope.currencyOptions[0].code;
            });

            resourceFactory.officeResource.getAllOffices(function (data) {
                scope.offices = data;
                scope.formData.officeId = scope.offices[0].id;
            });

            //events for credits
            scope.addCrAccount = function () {
                scope.formData.crAccounts.push({});
            }

            scope.removeCrAccount = function (index) {
                scope.formData.crAccounts.splice(index, 1);
            }

            //events for debits
            scope.addDebitAccount = function () {
                    scope.formData.dbAccounts.push({});
            }

            scope.removeDebitAccount = function (index) {
                scope.formData.dbAccounts.splice(index, 1);
            }

            // "Save as template": store the current debit/credit lines as a multi-line accounting rule,
            // reusable from Frequent Postings. The journal entry itself is not posted or cleared.
            var templateLines = function (rows, amountField, includeAmounts) {
                var seen = {};
                return _.compact(_.map(rows, function (row) {
                    if (!row.select || !row.select.id || seen[row.select.id]) {
                        return null;
                    }
                    seen[row.select.id] = true;
                    var line = {glAccountId: row.select.id};
                    if (includeAmounts && toAmount(row[amountField]) > 0) {
                        line.defaultAmount = row[amountField];
                    }
                    return line;
                }));
            };

            scope.canSaveTemplate = function () {
                return !!scope.formData.officeId && _.some(scope.formData.dbAccounts, function (row) {
                    return row.select && row.select.id;
                }) && _.some(scope.formData.crAccounts, function (row) {
                    return row.select && row.select.id;
                });
            };

            scope.saveAsTemplate = function () {
                $uibModal.open({
                    templateUrl: 'savejetemplate.html',
                    controller: SaveTemplateCtrl
                });
            };

            var SaveTemplateCtrl = function ($scope, $uibModalInstance) {
                $scope.template = {name: '', description: '', includeAmounts: true};
                $scope.debitCount = templateLines(scope.formData.dbAccounts, 'debitAmount', false).length;
                $scope.creditCount = templateLines(scope.formData.crAccounts, 'crAmount', false).length;
                $scope.save = function () {
                    var rule = {
                        name: $scope.template.name,
                        description: $scope.template.description,
                        officeId: scope.formData.officeId,
                        locale: scope.optlang.code,
                        dateFormat: scope.df,
                        debitLines: templateLines(scope.formData.dbAccounts, 'debitAmount', $scope.template.includeAmounts),
                        creditLines: templateLines(scope.formData.crAccounts, 'crAmount', $scope.template.includeAmounts)
                    };
                    resourceFactory.accountingRulesResource.save(rule, function (data) {
                        scope.savedTemplate = {id: data.resourceId, name: rule.name};
                        $uibModalInstance.close('saved');
                    });
                };
                $scope.cancel = function () {
                    $uibModalInstance.dismiss('cancel');
                };
            };

            scope.submit = function () {
                var jeTransaction = new Object();
                var reqDate = dateFilter(scope.first.date, scope.df);
                jeTransaction.locale = scope.optlang.code;
                jeTransaction.dateFormat = scope.df;
                jeTransaction.officeId = this.formData.officeId;
                jeTransaction.transactionDate = reqDate;
                jeTransaction.referenceNumber = this.formData.referenceNumber;
                jeTransaction.comments = this.formData.comments;
                jeTransaction.currencyCode = this.formData.currencyCode;
                jeTransaction.paymentTypeId = this.formData.paymentTypeId;
                jeTransaction.accountNumber = this.formData.accountNumber;
                jeTransaction.checkNumber = this.formData.checkNumber;
                jeTransaction.routingCode = this.formData.routingCode;
                jeTransaction.receiptNumber = this.formData.receiptNumber;
                jeTransaction.bankNumber = this.formData.bankNumber;

                //Construct credits array
                jeTransaction.credits = [];
                for (var i = 0; i < this.formData.crAccounts.length; i++) {
                    var temp = new Object();
                    if(this.formData.crAccounts[i].select){
                    	temp.glAccountId = this.formData.crAccounts[i].select.id;
                    }
                    temp.amount = this.formData.crAccounts[i].crAmount;
                    jeTransaction.credits.push(temp);
                }
                //construct debits array
                jeTransaction.debits = [];
                for (var i = 0; i < this.formData.dbAccounts.length; i++) {
                    var temp = new Object();
                    if(this.formData.dbAccounts[i].select){
                    	temp.glAccountId = this.formData.dbAccounts[i].select.id;
                    }
                    temp.amount = this.formData.dbAccounts[i].debitAmount;
                    jeTransaction.debits.push(temp);
                }

                resourceFactory.journalEntriesResource.save(jeTransaction, function (data) {
                    location.path('/viewtransactions/' + data.transactionId);
                });
            }
        }
    });
    mifosX.ng.application.controller('JournalEntryController', ['$scope', 'ResourceFactory', '$location', 'dateFilter', '$uibModal', mifosX.controllers.JournalEntryController]).run(function ($log) {
        $log.info("JournalEntryController initialized");
    });
}(mifosX.controllers || {}));