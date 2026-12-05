(function (module) {
    mifosX.controllers = _.extend(module, {
        AccountingRuleController: function (scope, resourceFactory, location, anchorScroll) {
            scope.routeTo = function (id) {
                location.path('/viewaccrule/' + id);
            };
            scope.scrollto = function (link){
                location.hash(link);
                anchorScroll();

            };

            // "Cash, Fees income, +2" summary of a template's line accounts
            scope.lineNames = function (lines) {
                var names = _.pluck(lines || [], 'glAccountName');
                return names.length > 2 ? names.slice(0, 2).join(', ') + ', +' + (names.length - 2) : names.join(', ');
            };

            resourceFactory.accountingRulesResource.get(function (data) {
                scope.rules = data;
            });
         

        }
    });
    mifosX.ng.application.controller('AccountingRuleController', ['$scope', 'ResourceFactory', '$location','$anchorScroll', mifosX.controllers.AccountingRuleController]).run(function ($log) {
        $log.info("AccountingRuleController initialized");
    });
}(mifosX.controllers || {}));