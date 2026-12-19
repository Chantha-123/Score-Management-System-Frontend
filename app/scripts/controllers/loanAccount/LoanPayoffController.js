(function (module) {
    mifosX.controllers = _.extend(module, {
        /**
         * Pays a loan off in full: remaining principal, interest accrued to the payoff date, fees and penalties due
         * up to that date, plus the product's early-payoff charge (if configured). The quote comes from the server's
         * payoff template; posting command=payoff closes the loan for exactly that amount.
         */
        LoanPayoffController: function (scope, routeParams, resourceFactory, location, dateFilter) {
            scope.accountId = routeParams.id;
            scope.formData = {transactionDate: new Date()};
            scope.restrictDate = new Date();
            scope.quote = null;

            var toNumber = function (value) {
                var number = parseFloat(value);
                return isNaN(number) ? 0 : number;
            };

            scope.retrievePayoffTemplate = function () {
                if (!scope.formData.transactionDate) {
                    scope.quote = null;
                    return;
                }
                resourceFactory.loanTrxnsTemplateResource.get({
                    loanId: scope.accountId,
                    command: 'payoff',
                    transactionDate: dateFilter(scope.formData.transactionDate, scope.df),
                    dateFormat: scope.df,
                    locale: scope.optlang.code
                }, function (data) {
                    var principal = toNumber(data.principalPortion);
                    var interest = toNumber(data.interestPortion);
                    var fee = toNumber(data.feeChargesPortion);
                    var penalty = toNumber(data.penaltyChargesPortion);
                    var total = toNumber(data.amount);
                    // the template folds the early-payoff charge into `amount` only, so it is the remainder
                    var payoffCharge = total - (principal + interest + fee + penalty);
                    scope.quote = {
                        principal: principal,
                        interest: interest,
                        fee: fee,
                        penalty: penalty,
                        payoffCharge: payoffCharge > 0.000001 ? payoffCharge : 0,
                        total: total,
                        currency: data.currency
                    };
                });
            };

            scope.$watch('formData.transactionDate', function () {
                scope.retrievePayoffTemplate();
            });

            scope.submit = function () {
                var payload = {
                    transactionDate: dateFilter(scope.formData.transactionDate, scope.df),
                    locale: scope.optlang.code,
                    dateFormat: scope.df
                };
                if (scope.formData.note) {
                    payload.note = scope.formData.note;
                }
                resourceFactory.loanTrxnsResource.save({loanId: scope.accountId, command: 'payoff'}, payload, function () {
                    location.path('/viewloanaccount/' + scope.accountId);
                });
            };

            scope.cancel = function () {
                location.path('/viewloanaccount/' + scope.accountId);
            };
        }
    });
    mifosX.ng.application.controller('LoanPayoffController', ['$scope', '$routeParams', 'ResourceFactory', '$location', 'dateFilter', mifosX.controllers.LoanPayoffController]).run(function ($log) {
        $log.info("LoanPayoffController initialized");
    });
}(mifosX.controllers || {}));
