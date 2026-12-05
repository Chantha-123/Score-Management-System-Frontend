/*
 * Shared form logic for the Add / Edit Accounting Rule screens (views/accounting/acc_rule_form_body.html).
 *
 * Each side (debit / credit) of a rule uses exactly one mode:
 *   'account' - one fixed GL account            -> accountToDebit / accountToCredit
 *   'lines'   - template lines: several fixed GL -> debitLines / creditLines [{glAccountId, defaultAmount}]
 *               accounts, each with an optional default amount (journal entry template)
 *   'tags'    - any account carrying the tags    -> debitTags / creditTags (+ allowMultiple...Entries)
 */
(function () {
    var SIDES = {
        debit: {mode: 'debitMode', lines: 'debitLines', account: 'accountToDebit', tags: 'debitTags', tagOptions: 'debitTagOptions',
            allowMultiple: 'allowMultipleDebitEntries'},
        credit: {mode: 'creditMode', lines: 'creditLines', account: 'accountToCredit', tags: 'creditTags', tagOptions: 'creditTagOptions',
            allowMultiple: 'allowMultipleCreditEntries'}
    };

    var toAmount = function (value) {
        if (value === undefined || value === null || value === '') {
            return 0;
        }
        var amount = parseFloat(String(value).replace(/[^0-9.,\-]/g, '').replace(',', '.'));
        return isNaN(amount) ? 0 : amount;
    };

    var hasValue = function (value) {
        return value !== undefined && value !== null && String(value).trim() !== '';
    };

    mifosX.accRuleForm = {

        /** Adds the shared state and functions to the controller scope. */
        init: function (scope) {
            scope.formData = scope.formData || {};
            scope.formData.debitTags = [];
            scope.formData.creditTags = [];
            scope.form = {debitMode: 'lines', creditMode: 'lines', debitLines: [{}], creditLines: [{}]};

            scope.setMode = function (side, mode) {
                var cfg = SIDES[side];
                if (scope.form[cfg.mode] === mode) {
                    return;
                }
                scope.form[cfg.mode] = mode;
                if (mode === 'lines' && !scope.form[cfg.lines].length) {
                    scope.form[cfg.lines].push({});
                }
            };

            scope.addLine = function (side) {
                scope.form[SIDES[side].lines].push({});
            };

            scope.removeLine = function (side, index) {
                scope.form[SIDES[side].lines].splice(index, 1);
            };

            scope.moveLine = function (side, index, delta) {
                var lines = scope.form[SIDES[side].lines];
                var target = index + delta;
                if (target < 0 || target >= lines.length) {
                    return;
                }
                var line = lines.splice(index, 1)[0];
                lines.splice(target, 0, line);
            };

            scope.linesTotal = function (side) {
                return Math.round(_.reduce(scope.form[SIDES[side].lines], function (sum, line) {
                    return sum + toAmount(line.defaultAmount);
                }, 0) * 1e6) / 1e6;
            };

            /** True when the same GL account is picked twice on one side (the API rejects that). */
            scope.isDuplicateLine = function (side, line) {
                if (!line.glAccountId) {
                    return false;
                }
                return _.filter(scope.form[SIDES[side].lines], function (other) {
                    return other.glAccountId === line.glAccountId;
                }).length > 1;
            };

            scope.hasDuplicateLines = function () {
                return _.some(['debit', 'credit'], function (side) {
                    return scope.form[SIDES[side].mode] === 'lines' && _.some(scope.form[SIDES[side].lines], function (line) {
                        return scope.isDuplicateLine(side, line);
                    });
                });
            };

            /** Both sides are template lines with defaults on every line, but the defaults do not balance. */
            scope.defaultsUnbalanced = function () {
                if (scope.form.debitMode !== 'lines' || scope.form.creditMode !== 'lines') {
                    return false;
                }
                var allSet = _.every(scope.form.debitLines.concat(scope.form.creditLines), function (line) {
                    return hasValue(line.defaultAmount);
                });
                return allSet && scope.linesTotal('debit') !== scope.linesTotal('credit');
            };

            // Tag pickers (moved from the old controllers). `this` is the template scope, which owns the
            // multi-select models (availableDebit, selectedDebit, ...).
            var moveTags = function (selected, from, to) {
                _.each(selected || [], function (tag) {
                    var index = _.findIndex(from, function (option) {
                        return option.id == tag.id;
                    });
                    if (index > -1) {
                        to.push({id: tag.id, name: tag.name});
                        from.splice(index, 1);
                    }
                });
            };
            scope.addDebitTag = function () {
                moveTags(this.availableDebit, scope.debitTagOptions, scope.formData.debitTags);
            };
            scope.removeDebitTag = function () {
                moveTags(this.selectedDebit, scope.formData.debitTags, scope.debitTagOptions);
            };
            scope.addCreditTag = function () {
                moveTags(this.availableCredit, scope.creditTagOptions, scope.formData.creditTags);
            };
            scope.removeCreditTag = function () {
                moveTags(this.selectedCredit, scope.formData.creditTags, scope.creditTagOptions);
            };
        },

        /** Fills the form from GET /accountingrules/{id}. */
        loadRule: function (scope, data) {
            scope.formData.name = data.name;
            scope.formData.officeId = data.officeId;
            scope.formData.description = data.description;

            _.each(SIDES, function (cfg, side) {
                var lines = data[cfg.lines];
                var tags = data[cfg.tags];
                var accounts = data[side + 'Accounts'];
                if (lines && lines.length) {
                    scope.form[cfg.mode] = 'lines';
                    scope.form[cfg.lines] = _.map(lines, function (line) {
                        return {glAccountId: line.glAccountId, defaultAmount: line.defaultAmount};
                    });
                } else if (tags && tags.length) {
                    scope.form[cfg.mode] = 'tags';
                    scope.form[cfg.lines] = [];
                    scope.formData[cfg.allowMultiple] = data[cfg.allowMultiple];
                    scope.formData[cfg.tags] = _.map(tags, function (tagRule) {
                        return {id: tagRule.tag.id, name: tagRule.tag.name};
                    });
                    // drop already-selected tags from the "available" list
                    scope[cfg.tagOptions] = _.reject(scope[cfg.tagOptions] || [], function (option) {
                        return _.findWhere(scope.formData[cfg.tags], {id: option.id});
                    });
                } else if (accounts && accounts.length) {
                    scope.form[cfg.mode] = 'account';
                    scope.form[cfg.lines] = [];
                    scope.formData[cfg.account] = accounts[0].id;
                }
            });
        },

        /** Builds the create/update request body. */
        buildPayload: function (scope) {
            var rule = {
                name: scope.formData.name,
                officeId: scope.formData.officeId,
                description: scope.formData.description,
                locale: scope.optlang.code,
                dateFormat: scope.df
            };
            _.each(SIDES, function (cfg) {
                var mode = scope.form[cfg.mode];
                if (mode === 'lines') {
                    rule[cfg.lines] = _.map(_.filter(scope.form[cfg.lines], function (line) {
                        return line.glAccountId;
                    }), function (line) {
                        var entry = {glAccountId: line.glAccountId};
                        if (hasValue(line.defaultAmount)) {
                            entry.defaultAmount = line.defaultAmount;
                        }
                        return entry;
                    });
                } else if (mode === 'tags') {
                    rule[cfg.allowMultiple] = !!scope.formData[cfg.allowMultiple];
                    rule[cfg.tags] = _.pluck(scope.formData[cfg.tags], 'id');
                } else {
                    rule[cfg.account] = scope.formData[cfg.account];
                }
            });
            return rule;
        }
    };
}());
