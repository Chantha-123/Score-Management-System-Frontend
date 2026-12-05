(function (module) {
    mifosX.controllers = _.extend(module, {
        ViewAccountingClosureController: function (scope, resourceFactory, location, routeParams, $uibModal, http, API_VERSION, $rootScope) {
            scope.accountClosure = {};
            scope.choice = 0;
            resourceFactory.accountingClosureResource.getView({accId: routeParams.id}, function (data) {
                scope.accountClosure = data;
            });
            scope.deleteAcc = function () {
                $uibModal.open({
                    templateUrl: 'deleteacc.html',
                    controller: AccDeleteCtrl
                });
            };
            // Edit comments: PUT /glclosures/{id} with { comments } (GLClosuresApiResource @PUT, UPDATE_GLCLOSURE).
            scope.editComments = function () {
                $uibModal.open({
                    templateUrl: 'editaccclosurecomments.html',
                    controller: AccEditCommentsCtrl
                });
            };
            var AccEditCommentsCtrl = function ($scope, $uibModalInstance) {
                $scope.editData = {comments: scope.accountClosure.comments};
                $scope.save = function () {
                    http({
                        method: 'PUT',
                        url: $rootScope.hostUrl + API_VERSION + '/glclosures/' + routeParams.id,
                        data: {comments: $scope.editData.comments}
                    }).then(function () {
                        scope.accountClosure.comments = $scope.editData.comments;
                        resourceFactory.accountingClosureResource.getView({accId: routeParams.id}, function (data) {
                            scope.accountClosure = data;
                        });
                        $uibModalInstance.close('save');
                    });
                };
                $scope.cancel = function () {
                    $uibModalInstance.dismiss('cancel');
                };
            };
            var AccDeleteCtrl = function ($scope, $uibModalInstance) {
                $scope.delete = function () {
                    resourceFactory.accountingClosureResource.delete({accId: routeParams.id}, {}, function (data) {
                        $uibModalInstance.close('delete');
                        location.path('/accounts_closure');
                    });
                };
                $scope.cancel = function () {
                    $uibModalInstance.dismiss('cancel');
                };
            };

        }
    });
    mifosX.ng.application.controller('ViewAccountingClosureController', ['$scope', 'ResourceFactory', '$location', '$routeParams', '$uibModal', '$http', 'API_VERSION', '$rootScope', mifosX.controllers.ViewAccountingClosureController]).run(function ($log) {
        $log.info("ViewAccountingClosureController initialized");
    });
}(mifosX.controllers || {}));
