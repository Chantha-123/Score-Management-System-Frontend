(function (module) {
    mifosX.filters = _.extend(module, {
        // Age in completed years from a date of birth. Accepts a Date, Fineract's [yyyy, mm, dd] array or a date string.
        // Returns '' when there is no (valid) date or it is in the future.
        AgeFromDob: function () {
            return function (dob) {
                if (!dob) {
                    return '';
                }
                var birth;
                if (angular.isArray(dob)) {
                    birth = new Date(dob[0], dob[1] - 1, dob[2]);
                } else if (angular.isDate(dob)) {
                    birth = dob;
                } else {
                    birth = new Date(dob);
                }
                if (isNaN(birth.getTime())) {
                    return '';
                }
                var today = new Date();
                var age = today.getFullYear() - birth.getFullYear();
                if (today.getMonth() < birth.getMonth()
                    || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
                    age--;
                }
                return age >= 0 ? age : '';
            };
        }
    });
    mifosX.ng.application.filter('ageFromDob', [mifosX.filters.AgeFromDob]).run(function ($log) {
        $log.info("AgeFromDob filter initialized");
    });
}(mifosX.filters || {}));
