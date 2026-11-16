(function (module) {
    mifosX.directives = _.extend(module, {
        /**
         * Compact loan context strip for loan action forms (Phase 2 layout, needs a .ui-v2 ancestor).
         *
         *   <loan-summary-strip loan-id="accountId"></loan-summary-strip>
         *   <loan-summary-strip loan-id="accountId" loan="loan"></loan-summary-strip>
         *
         * loan-id: expression evaluating to the loan id; the loan is fetched once with the repayment schedule.
         * loan (optional): a loan object the page already has; it is used instead of fetching. When the
         * attribute is bound to an empty scope property, the fetched loan is written back to it, so the page
         * can reuse it (e.g. for its breadcrumb) without a second request.
         * Renders nothing on error; shows a skeleton while loading.
         */
        LoanSummaryStripDirective: function (resourceFactory) {
            return {
                restrict: "E",
                scope: {
                    loanId: "=",
                    loan: "=?"
                },
                template: "<div class='ui-skeleton ui-loan-summary-skeleton' ng-show=\"state == 'loading'\"></div>" +
                    "<div class='ui-summary ui-loan-summary' ng-if=\"state == 'ready'\">" +
                    "<div class='ui-summary-item ui-loan-summary-who'>" +
                    "<span class='ui-summary-label'>{{'label.heading.loanaccount' | translate}} #{{data.accountNo}}</span>" +
                    "<span class='ui-summary-value'>{{data.clientName || data.group.name}}</span>" +
                    "</div>" +
                    "<div class='ui-summary-item' ng-if='data.summary'>" +
                    "<span class='ui-summary-label'>{{'label.heading.outstanding' | translate}}</span>" +
                    "<span class='ui-summary-value'>{{currencySymbol}} {{data.summary.totalOutstanding | number}}</span>" +
                    "</div>" +
                    "<div class='ui-summary-item' ng-if='data.summary'>" +
                    "<span class='ui-summary-label'>{{'label.heading.overdue' | translate}}</span>" +
                    "<span class='ui-summary-value' ng-class=\"{'is-danger': data.summary.totalOverdue > 0, 'is-muted': !(data.summary.totalOverdue > 0)}\">" +
                    "{{currencySymbol}} {{(data.summary.totalOverdue || 0) | number}}</span>" +
                    "</div>" +
                    "<div class='ui-summary-item' ng-if='!data.summary'>" +
                    "<span class='ui-summary-label'>{{'label.heading.principal' | translate}}</span>" +
                    "<span class='ui-summary-value'>{{currencySymbol}} {{(data.approvedPrincipal || data.principal) | number}}</span>" +
                    "</div>" +
                    "<div class='ui-summary-item' ng-if='nextDue'>" +
                    "<span class='ui-summary-label'>{{'label.nextrepaymentdate' | translate}}</span>" +
                    "<span class='ui-summary-value'>{{currencySymbol}} {{nextDue.amount | number}}" +
                    " <small class='ui-loan-summary-date'>{{nextDue.dueDate | DateFormat}}</small></span>" +
                    "</div>" +
                    "</div>",
                link: function (scope, element, attrs) {
                    var hasLoanAttr = angular.isDefined(attrs.loan);
                    var requestedId = null;
                    scope.state = "loading";

                    function findNextDue(loan) {
                        var periods = loan.repaymentSchedule && loan.repaymentSchedule.periods;
                        if (!periods) {
                            return null;
                        }
                        for (var i = 0; i < periods.length; i++) {
                            var p = periods[i];
                            if (p.period && !p.complete) {
                                return {
                                    dueDate: p.dueDate,
                                    amount: p.totalOutstandingForPeriod != null ? p.totalOutstandingForPeriod : p.totalDueForPeriod
                                };
                            }
                        }
                        return null;
                    }

                    function apply(loan) {
                        scope.data = loan;
                        scope.currencySymbol = loan.currency ? (loan.currency.displaySymbol || loan.currency.code) : "";
                        scope.nextDue = findNextDue(loan);
                        scope.state = "ready";
                    }

                    function fetch(id) {
                        if (!id || id == requestedId) {
                            return;
                        }
                        requestedId = id;
                        scope.state = "loading";
                        resourceFactory.LoanAccountResource.getLoanAccountDetails({loanId: id, associations: 'repaymentSchedule'}, function (loan) {
                            if (requestedId != id) {
                                return;
                            }
                            apply(loan);
                            if (hasLoanAttr && !scope.loan) {
                                scope.loan = loan;
                            }
                        }, function () {
                            if (requestedId == id) {
                                scope.state = "error";
                            }
                        });
                    }

                    // a loan passed in by the page wins, unless it lacks the schedule we already fetched for it
                    scope.$watch("loan", function (loan) {
                        if (!loan || !loan.id || loan === scope.data) {
                            return;
                        }
                        if (scope.data && scope.data.id == loan.id && scope.data.repaymentSchedule && !loan.repaymentSchedule) {
                            return;
                        }
                        requestedId = loan.id;
                        apply(loan);
                    });

                    scope.$watch("loanId", function (id) {
                        if (!id || (scope.data && scope.data.id == id)) {
                            return;
                        }
                        fetch(id);
                    });
                }
            };
        }
    });
}(mifosX.directives || {}));

mifosX.ng.application.directive("loanSummaryStrip", ['ResourceFactory', mifosX.directives.LoanSummaryStripDirective]).run(function ($log) {
    $log.info("LoanSummaryStripDirective initialized");
});
