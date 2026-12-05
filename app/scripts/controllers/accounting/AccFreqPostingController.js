(function (module) {
    mifosX.controllers = _.extend(module, {
        AccFreqPostingController: function (scope, resourceFactory, location, dateFilter) {

            scope.formData = {};
            scope.formData.crAccounts = [];
            scope.formData.dbAccounts = [];
            scope.first = {};
            scope.allowCreditEntries = true;
            scope.allowDebitEntries = true;
            scope.errorcreditevent = false;
            scope.errordebitevent = false;
            scope.restrictDate = new Date();
            scope.showPaymentDetails = false;

            resourceFactory.accountingRulesResource.getAllRules({associations: 'all'}, function (data) {
                scope.rules = data;
            });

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

            // Template (multi-line) rule: one locked row per line, pre-filled with the line's default amount.
            var templateRows = function (lines, amountField) {
                return _.map(lines, function (line) {
                    var row = {templateLine: true, select: {id: line.glAccountId, name: line.glAccountName, glCode: line.glCode}};
                    if (line.defaultAmount !== null && line.defaultAmount !== undefined) {
                        row[amountField] = line.defaultAmount;
                    }
                    return row;
                });
            };

            scope.isTemplateRule = function () {
                var rule = scope.formData.rule;
                return !!(rule && ((rule.debitLines && rule.debitLines.length) || (rule.creditLines && rule.creditLines.length)));
            };

            //event for rule change
            scope.resetCrAndDb = function (rule) {
                scope.rule = rule;
                if (!rule) {
                    scope.formData.crAccounts = [];
                    scope.formData.dbAccounts = [];
                    return;
                }

                if (rule.debitLines && rule.debitLines.length) {
                    scope.formData.dbAccounts = templateRows(rule.debitLines, 'debitAmount');
                    scope.allowDebitEntries = false;
                } else {
                    scope.formData.dbAccounts = [{}];
                    scope.allowDebitEntries = !!rule.allowMultipleDebitEntries;
                }
                if (rule.creditLines && rule.creditLines.length) {
                    scope.formData.crAccounts = templateRows(rule.creditLines, 'crAmount');
                    scope.allowCreditEntries = false;
                } else {
                    scope.formData.crAccounts = [{}];
                    scope.allowCreditEntries = !!rule.allowMultipleCreditEntries;
                }
            };
            
            //events for credits
            scope.addCrAccount = function () {
                scope.errorcreditevent = false;
                scope.formData.crAccounts.push({});
                scope.formData.crAmountTemplate = undefined;
                if (scope.formData.rule) {
                    if (!scope.formData.rule.allowMultipleCreditEntries) {
                        scope.allowCreditEntries = false;
                    }
                }
            }

            scope.removeCrAccount = function (index) {
                scope.formData.crAccounts.splice(index, 1);
                if (scope.formData.crAccounts.length == 0) {
                    scope.allowCreditEntries = true;
                }
            }

            //events for debits
            scope.addDebitAccount = function () {
                scope.errordebitevent = false;
                scope.formData.dbAccounts.push({});
                scope.formData.debitAmountTemplate = undefined;
                if (scope.formData.rule) {
                    if (!scope.formData.rule.allowMultipleDebitEntries) {
                        scope.allowDebitEntries = false;
                    }
                }
            }

            scope.removeDebitAccount = function (index) {
                scope.formData.dbAccounts.splice(index, 1);
                if (scope.formData.dbAccounts.length == 0) {
                    scope.allowDebitEntries = true;
                }
            }

            // Live totals for the debit/credit footer. Display only: submit() builds the payload.
            // number-format leaves digits plus the locale decimal separator in the model, so swap that for '.'.
            var toAmount = function (value) {
                if (value === undefined || value === null || value === '') {
                    return 0;
                }
                var amount = parseFloat(String(value).replace(/[^0-9.]/g, '.'));
                return isNaN(amount) ? 0 : amount;
            };
            var sumLines = function (lines, field) {
                return Math.round(_.reduce(lines, function (sum, line) {
                    return sum + toAmount(line[field]);
                }, 0) * 1e6) / 1e6;
            };
            scope.totalDebits = function () {
                return sumLines(scope.formData.dbAccounts, 'debitAmount');
            };
            scope.totalCredits = function () {
                return sumLines(scope.formData.crAccounts, 'crAmount');
            };
            scope.difference = function () {
                return Math.round((scope.totalDebits() - scope.totalCredits()) * 1e6) / 1e6;
            };
            scope.hasAmounts = function () {
                return scope.totalDebits() > 0 || scope.totalCredits() > 0;
            };
            scope.isBalanced = function () {
                return scope.totalDebits() > 0 && scope.difference() === 0;
            };
            scope.currencyDecimals = function () {
                var currency = _.findWhere(scope.currencyOptions || [], {code: scope.formData.currencyCode});
                return currency && currency.decimalPlaces != null ? currency.decimalPlaces : 2;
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
                if (this.formData.rule) {
                    jeTransaction.accountingRule = this.formData.rule.id;
                }
                jeTransaction.currencyCode = this.formData.currencyCode;
                jeTransaction.paymentTypeId = this.formData.paymentTypeId;
                jeTransaction.accountNumber = this.formData.accountNumber;
                jeTransaction.checkNumber = this.formData.checkNumber;
                jeTransaction.routingCode = this.formData.routingCode;
                jeTransaction.receiptNumber = this.formData.receiptNumber;
                jeTransaction.bankNumber = this.formData.bankNumber;

                //Construct credits array (template lines left empty or zero are skipped)
                jeTransaction.credits = [];
                for (var i = 0; i < this.formData.crAccounts.length; i++) {
                    if (this.formData.crAccounts[i].templateLine && !toAmount(this.formData.crAccounts[i].crAmount)) {
                        continue;
                    }
                    var temp = new Object();
                    temp.glAccountId = this.formData.crAccounts[i].select.id;
                    temp.amount = this.formData.crAccounts[i].crAmount;
                    jeTransaction.credits.push(temp);
                }

                //construct debits array (template lines left empty or zero are skipped)
                jeTransaction.debits = [];
                for (var i = 0; i < this.formData.dbAccounts.length; i++) {
                    if (this.formData.dbAccounts[i].templateLine && !toAmount(this.formData.dbAccounts[i].debitAmount)) {
                        continue;
                    }
                    var temp = new Object();
                    temp.glAccountId = this.formData.dbAccounts[i].select.id;
                    temp.amount = this.formData.dbAccounts[i].debitAmount;
                    jeTransaction.debits.push(temp);
                }

                resourceFactory.journalEntriesResource.save(jeTransaction, function (data) {
                    location.path('/viewtransactions/' + data.transactionId);
                });
            }
        }
    });
    mifosX.ng.application.controller('AccFreqPostingController', ['$scope', 'ResourceFactory', '$location', 'dateFilter', mifosX.controllers.AccFreqPostingController]).run(function ($log) {
        $log.info("AccFreqPostingController initialized");
    });
}(mifosX.controllers || {}));
