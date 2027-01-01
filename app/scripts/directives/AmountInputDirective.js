(function (module) {
    mifosX.directives = _.extend(module, {
        // Money text input: shows thousand separators while the field is not being edited; the model is always a plain number.
        // Unlike number-format it does not depend on the UI language, so the model never becomes a localized string.
        AmountInputDirective: function () {
            return {
                restrict: 'A',
                require: 'ngModel',
                link: function (scope, element, attrs, modelCtrl) {
                    function format(value) {
                        if (value === null || value === undefined || value === '' || isNaN(value)) {
                            return '';
                        }
                        var parts = String(value).split('.');
                        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                        return parts.join('.');
                    }

                    modelCtrl.$formatters.push(format);
                    modelCtrl.$parsers.push(function (text) {
                        var plain = String(text || '').replace(/[,\s]/g, '');
                        if (plain === '') {
                            return null;
                        }
                        // undefined marks the input as invalid
                        return /^(\d+\.?\d*|\.\d+)$/.test(plain) ? parseFloat(plain) : undefined;
                    });
                    element.on('blur', function () {
                        if (modelCtrl.$valid) {
                            modelCtrl.$viewValue = format(modelCtrl.$modelValue);
                            modelCtrl.$render();
                        }
                    });
                }
            };
        }
    });
}(mifosX.directives || {}));
mifosX.ng.application.directive("amountInput", [mifosX.directives.AmountInputDirective]).run(function ($log) {
    $log.info("AmountInputDirective initialized");
});
