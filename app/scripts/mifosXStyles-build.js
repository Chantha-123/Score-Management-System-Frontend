define(['underscore'], function () {
    var styles = {
        css: [
            'fontawesome.css',
            'styles.css',
            'theme.css'   // must stay last: overrides styles.css (see styles/theme.css)
            ]
    };

    require(_.reduce(_.keys(styles), function (list, pluginName) {
        return list.concat(_.map(styles[pluginName], function (stylename) {
            return pluginName + '!styles/' + stylename;
        }));
    }, []));
});
