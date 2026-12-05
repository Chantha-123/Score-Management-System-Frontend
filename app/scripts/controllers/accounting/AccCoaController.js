(function (module) {
    mifosX.controllers = _.extend(module, {
        AccCoaController: function (scope,$rootScope, translate, resourceFactory, location, anchorScroll, $filter) {
			
			$rootScope.tempNodeID = -100; // variable used to store nodeID (from directive), so it(nodeID) is available for detail-table
			
            scope.coadata = [];
            scope.isTreeView = false;

            // UX helpers (list view): account-type filter chips, hierarchy indentation, counts
            scope.coaTypeFilter = '';
            scope.coaVisible = [];
            scope.coaIndex = {};
            scope.coaTypeCounts = {};
            scope.coaTypeTabs = [
                {value: 'ASSET', code: 'accountType.asset'},
                {value: 'LIABILITY', code: 'accountType.liability'},
                {value: 'EQUITY', code: 'accountType.equity'},
                {value: 'INCOME', code: 'accountType.income'},
                {value: 'EXPENSE', code: 'accountType.expense'}
            ];

            scope.setView = function (treeView) {
                scope.isTreeView = !!treeView;
            };

            scope.setTypeFilter = function (typeValue) {
                scope.coaTypeFilter = typeValue || '';
            };

            scope.clearFilter = function () {
                scope.filterText = '';
                scope.onFilter();
            };

            scope.selectedTreeAccount = function () {
                return scope.coaIndex[$rootScope.tempNodeID];
            };

            // Annotates each account with depth/treeOrder so the flat list can show the hierarchy
            var annotateHierarchy = function (accounts) {
                var byId = {}, childrenOf = {}, roots = [], i;
                for (i = 0; i < accounts.length; i++) {
                    byId[accounts[i].id] = accounts[i];
                }
                for (i = 0; i < accounts.length; i++) {
                    var acc = accounts[i];
                    if (acc.parentId != null && byId[acc.parentId] && acc.parentId !== acc.id) {
                        (childrenOf[acc.parentId] = childrenOf[acc.parentId] || []).push(acc);
                    } else {
                        roots.push(acc);
                    }
                }
                var byCode = function (a, b) {
                    var ta = (a.type && a.type.id) || 0, tb = (b.type && b.type.id) || 0;
                    if (ta !== tb) {
                        return ta - tb;
                    }
                    return String(a.glCode).localeCompare(String(b.glCode), undefined, {numeric: true});
                };
                var order = 0, visited = {};
                var walk = function (nodes, depth) {
                    nodes.sort(byCode);
                    for (var j = 0; j < nodes.length; j++) {
                        var node = nodes[j];
                        if (visited[node.id]) {
                            continue;
                        }
                        visited[node.id] = true;
                        node.depth = depth;
                        node.treeOrder = order++;
                        node.isHeader = !!(node.usage && node.usage.value == 'HEADER');
                        if (childrenOf[node.id]) {
                            walk(childrenOf[node.id], depth + 1);
                        }
                    }
                };
                walk(roots, 0);
                for (i = 0; i < accounts.length; i++) {
                    if (!visited[accounts[i].id]) {
                        walk([accounts[i]], 0);
                    }
                }
                scope.coaIndex = byId;
            };

            var safeSearch = function (list, text) {
                if (!text) {
                    return list;
                }
                try {
                    return $filter('SearchFilter')(list, text);
                } catch (e) {
                    // invalid regex characters typed: fall back to an escaped literal search
                    return $filter('SearchFilter')(list, String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
                }
            };

            var refreshVisible = function () {
                var all = scope.coadatas || [];
                var searched = safeSearch(all, scope.filterText);
                var counts = {ALL: searched.length};
                var visible = [];
                for (var i = 0; i < searched.length; i++) {
                    var typeValue = searched[i].type && searched[i].type.value;
                    counts[typeValue] = (counts[typeValue] || 0) + 1;
                    if (!scope.coaTypeFilter || typeValue === scope.coaTypeFilter) {
                        visible.push(searched[i]);
                    }
                }
                visible.sort(function (a, b) {
                    return a.treeOrder - b.treeOrder;
                });
                scope.coaTypeCounts = counts;
                scope.coaVisible = visible;
            };

            scope.$watchGroup(['filterText', 'coaTypeFilter', 'coadatas'], refreshVisible);

            scope.routeTo = function (id) {
                location.path('/viewglaccount/' + id);
            };

            scope.scrollto = function (link){
                location.hash(link);
                anchorScroll();

            };

            if (!scope.searchCriteria.acoa) {
                scope.searchCriteria.acoa = null;
                scope.saveSC();
            }
            scope.filterText = scope.searchCriteria.acoa;

            scope.onFilter = function () {
                scope.searchCriteria.acoa = scope.filterText || '';
                scope.saveSC();
            };

            scope.deepCopy = function (obj) {
                if (Object.prototype.toString.call(obj) === '[object Array]') {
                    var out = [], i = 0, len = obj.length;
                    for (; i < len; i++) {
                        out[i] = arguments.callee(obj[i]);
                    }
                    return out;
                }
                if (typeof obj === 'object') {
                    var out = {}, i;
                    for (i in obj) {
                        out[i] = arguments.callee(obj[i]);
                    }
                    return out;
                }
                return obj;
            }

            scope.ChartsPerPage = 15;
            resourceFactory.accountCoaResource.getAllAccountCoas(function (data) {
                var coaList = scope.deepCopy(data);
                annotateHierarchy(coaList);
                scope.coadatas = coaList;
                scope.ASSET = translate.instant('ASSET') ;
                scope.LIABILITY = translate.instant('LIABILITY') ;
                scope.EQUITY = translate.instant('EQUITY') ;
                scope.INCOME = translate.instant('INCOME') ;
                scope.EXPENSE = translate.instant('EXPENSE') ;
                scope.Accounting = translate.instant('Accounting') ;

                var assetObject = {id: -1, name: scope.ASSET, parentId: -999, children: []};
                var liabilitiesObject = {id: -2, name: scope.LIABILITY, parentId: -999, children: []};
                var equitiyObject = {id: -3, name: scope.EQUITY, parentId: -999, children: []};
                var incomeObject = {id: -4, name: scope.INCOME, parentId: -999, children: []};
                var expenseObject = {id: -5, name: scope.EXPENSE, parentId: -999, children: []};
                var rootObject = {id: -999, name: scope.Accounting, children: []};
                var rootArray = [rootObject, assetObject, liabilitiesObject, equitiyObject, incomeObject, expenseObject];
				
                var idToNodeMap = {};
                for (var i in rootArray) {
                    idToNodeMap[rootArray[i].id] = rootArray[i];
                }

                for (i = 0; i < data.length; i++) {
                    if (data[i].type.value == "ASSET") {
                        if (data[i].parentId == null)  data[i].parentId = -1;
                    } else if (data[i].type.value == "LIABILITY") {
                        if (data[i].parentId == null)  data[i].parentId = -2;
                    } else if (data[i].type.value == "EQUITY") {
                        if (data[i].parentId == null)  data[i].parentId = -3;
                    } else if (data[i].type.value == "INCOME") {
                        if (data[i].parentId == null)  data[i].parentId = -4;
                    } else if (data[i].type.value == "EXPENSE") {
                        if (data[i].parentId == null)  data[i].parentId = -5;
                    }
                    delete data[i].disabled;
                    delete data[i].manualEntriesAllowed;
                    delete data[i].type;
                    delete data[i].usage;
                    delete data[i].description;
                    delete data[i].nameDecorated;
                    delete data[i].tagId;
                    data[i].children = [];
                    idToNodeMap[data[i].id] = data[i];
                }

                function sortByParentId(a, b) {
                    return a.parentId - b.parentId;
                }

                data.sort(sortByParentId);
                var glAccountsArray = rootArray.concat(data);
				
				var root = [];
                for (var i = 0; i < glAccountsArray.length; i++) {
                    var currentObj = glAccountsArray[i];
                    if (typeof currentObj.parentId === "undefined") {
                        root.push(currentObj);
                    } else {
                        parentNode = idToNodeMap[currentObj.parentId];
                        parentNode.children.push(currentObj);
                        currentObj.collapsed = "true";
                    }
                }
                scope.treedata = root;
            });
			
			
        }
    });
    mifosX.ng.application.controller('AccCoaController', ['$scope','$rootScope', '$translate', 'ResourceFactory', '$location','$anchorScroll', '$filter', mifosX.controllers.AccCoaController]).run(function ($log) {
        $log.info("AccCoaController initialized");
    });
}(mifosX.controllers || {}));
