(function (module) {
    mifosX.filters = _.extend(module, {
        // Bilingual code value label: "English - ខ្មែរ".
        // English name lives in codeValue.name, Khmer name in codeValue.description (m_code_value.code_description).
        CodeValueLabel: function () {
            return function (codeValue) {
                if (!codeValue) {
                    return '';
                }
                var name = codeValue.name || '';
                var khmer = codeValue.description;
                return khmer ? name + ' - ' + khmer : name;
            };
        }
    });
    mifosX.ng.application.filter('codeValueLabel', [mifosX.filters.CodeValueLabel]).run(function ($log) {
        $log.info("CodeValueLabel filter initialized");
    });
}(mifosX.filters || {}));
