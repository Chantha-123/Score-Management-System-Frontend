(function (module) {
    mifosX.controllers = _.extend(module, {
        AccEditRuleController: function (scope, resourceFactory, location, routeParams) {

            // Shared add/edit form state and helpers: AccRuleFormHelper.js
            mifosX.accRuleForm.init(scope);
            scope.offices = [];

            resourceFactory.accountingRulesResource.getById({accountingRuleId: routeParams.id, template: true}, function (data) {
                scope.glAccounts = data.allowedAccounts;
                scope.offices = data.allowedOffices;
                scope.creditTagOptions = data.allowedCreditTagOptions;
                scope.debitTagOptions = data.allowedDebitTagOptions;
                scope.accountingRuleId = data.id;
                mifosX.accRuleForm.loadRule(scope, data);
            });

            scope.submit = function () {
                resourceFactory.accountingRulesResource.update({accountingRuleId: routeParams.id}, mifosX.accRuleForm.buildPayload(scope), function (data) {
                    location.path('/viewaccrule/' + data.resourceId);
                });
            };
        }
    });
    mifosX.ng.application.controller('AccEditRuleController', ['$scope', 'ResourceFactory', '$location', '$routeParams', mifosX.controllers.AccEditRuleController]).run(function ($log) {
        $log.info("AccEditRuleController initialized");
    });
}(mifosX.controllers || {}));
