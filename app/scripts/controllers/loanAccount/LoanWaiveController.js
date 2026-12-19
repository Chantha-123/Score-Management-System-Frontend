(function (module) {
    mifosX.controllers = _.extend(module, {
        /**
         * One screen to waive interest, a fee or a penalty on an active loan.
         *  - interest: posts the standard waiveinterest transaction (amount defaults to the interest outstanding)
         *  - fee / penalty: waives one unpaid loan charge (for installment fees, one installment of it)
         * Each type is offered only to users holding the matching permission.
         */
        LoanWaiveController: function (scope, routeParams, resourceFactory, location, dateFilter) {
            scope.accountId = routeParams.id;
            scope.restrictDate = new Date();
            scope.canWaiveInterest = scope.hasPermission('WAIVEINTERESTPORTION_LOAN');
            scope.canWaiveCharge = scope.hasPermission('WAIVE_LOANCHARGE');

            scope.waiveTypes = [];
            if (scope.canWaiveInterest) {
                scope.waiveTypes.push({id: 'interest', label: 'label.input.waive.interest'});
            }
            if (scope.canWaiveCharge) {
                scope.waiveTypes.push({id: 'fee', label: 'label.input.waive.fee'});
                scope.waiveTypes.push({id: 'penalty', label: 'label.input.waive.penalty'});
            }

            scope.form = {waiveType: scope.waiveTypes.length ? scope.waiveTypes[0].id : null};
            scope.interestForm = {transactionDate: new Date()};
            scope.chargeForm = {};
            scope.outstandingCharges = [];
            scope.installmentCharges = null;

            var isOutstanding = function (charge) {
                return !charge.paid && !charge.waived && parseFloat(charge.amountOutstanding) > 0
                    && !(charge.chargeTimeType && charge.chargeTimeType.value == 'Disbursement');
            };

            resourceFactory.LoanAccountResource.getLoanAccountDetails({loanId: scope.accountId, associations: 'charges'}, function (loan) {
                scope.currency = loan.currency;
                scope.allOutstandingCharges = _.filter(loan.charges || [], isOutstanding);
                scope.refreshChargeList();
            });

            if (scope.canWaiveInterest) {
                resourceFactory.loanTrxnsTemplateResource.get({loanId: scope.accountId, command: 'waiveinterest'}, function (data) {
                    scope.interestOutstanding = data.amount;
                    scope.interestForm.transactionAmount = data.amount;
                    if (data.date) {
                        scope.interestForm.transactionDate = new Date(data.date);
                    }
                });
            }

            scope.refreshChargeList = function () {
                var wantPenalty = scope.form.waiveType == 'penalty';
                scope.outstandingCharges = _.filter(scope.allOutstandingCharges || [], function (charge) {
                    return !!charge.penalty == wantPenalty;
                });
                scope.chargeForm = {chargeId: scope.outstandingCharges.length ? scope.outstandingCharges[0].id : null};
                scope.onChargeChange();
            };

            // Installment fees are waived one installment at a time, so load that charge's unpaid installments.
            scope.onChargeChange = function () {
                scope.installmentCharges = null;
                scope.chargeForm.installmentNumber = null;
                if (!scope.chargeForm.chargeId) {
                    return;
                }
                resourceFactory.LoanAccountResource.get({loanId: scope.accountId, resourceType: 'charges', chargeId: scope.chargeForm.chargeId}, function (charge) {
                    if (charge.chargeTimeType.value !== 'Specified due date' && charge.installmentChargeData) {
                        scope.installmentCharges = _.filter(charge.installmentChargeData, function (installment) {
                            return !installment.paid && !installment.waived;
                        });
                        if (scope.installmentCharges.length) {
                            scope.chargeForm.installmentNumber = scope.installmentCharges[0].installmentNumber;
                        }
                    }
                });
            };

            scope.selectedCharge = function () {
                return _.find(scope.outstandingCharges, function (charge) {
                    return charge.id == scope.chargeForm.chargeId;
                });
            };

            scope.canSubmit = function () {
                if (scope.form.waiveType == 'interest') {
                    return parseFloat(scope.interestForm.transactionAmount) > 0 && !!scope.interestForm.transactionDate;
                }
                if (!scope.chargeForm.chargeId) {
                    return false;
                }
                return !scope.installmentCharges || !!scope.chargeForm.installmentNumber;
            };

            var backToLoan = function () {
                location.path('/viewloanaccount/' + scope.accountId);
            };

            scope.submit = function () {
                if (!scope.canSubmit()) {
                    return;
                }
                if (scope.form.waiveType == 'interest') {
                    var interestPayload = {
                        transactionDate: dateFilter(scope.interestForm.transactionDate, scope.df),
                        transactionAmount: scope.interestForm.transactionAmount,
                        locale: scope.optlang.code,
                        dateFormat: scope.df
                    };
                    if (scope.interestForm.note) {
                        interestPayload.note = scope.interestForm.note;
                    }
                    resourceFactory.loanTrxnsResource.save({loanId: scope.accountId, command: 'waiveinterest'}, interestPayload, backToLoan);
                } else {
                    var chargePayload = {locale: scope.optlang.code, dateFormat: scope.df};
                    if (scope.installmentCharges) {
                        chargePayload.installmentNumber = scope.chargeForm.installmentNumber;
                    }
                    resourceFactory.LoanAccountResource.save({loanId: scope.accountId, resourceType: 'charges', chargeId: scope.chargeForm.chargeId, command: 'waive'},
                        chargePayload, backToLoan);
                }
            };

            scope.cancel = backToLoan;
        }
    });
    mifosX.ng.application.controller('LoanWaiveController', ['$scope', '$routeParams', 'ResourceFactory', '$location', 'dateFilter', mifosX.controllers.LoanWaiveController]).run(function ($log) {
        $log.info("LoanWaiveController initialized");
    });
}(mifosX.controllers || {}));
