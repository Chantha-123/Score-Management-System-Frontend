(function (module) {
    mifosX.controllers = _.extend(module, {
        AccCreateRuleController: function (scope, resourceFactory, location) {

            // Shared add/edit form state and helpers: AccRuleFormHelper.js
            mifosX.accRuleForm.init(scope);

            resourceFactory.accountingRulesTemplateResource.get(function (data) {
                scope.glAccounts = data.allowedAccounts;
                scope.offices = data.allowedOffices;
                scope.creditTagOptions = data.allowedCreditTagOptions;
                scope.debitTagOptions = data.allowedDebitTagOptions;
                if (scope.offices && scope.offices.length) {
                    scope.formData.officeId = scope.offices[0].id;
                }
            });

            scope.submit = function () {
                resourceFactory.accountingRulesResource.save(mifosX.accRuleForm.buildPayload(scope), function (data) {
                    location.path('/viewaccrule/' + data.resourceId);
                });
            };
        }
    });
    mifosX.ng.application.controller('AccCreateRuleController', ['$scope', 'ResourceFactory', '$location', mifosX.controllers.AccCreateRuleController]).run(function ($log) {
        $log.info("AccCreateRuleController initialized");
    });
}(mifosX.controllers || {}));
