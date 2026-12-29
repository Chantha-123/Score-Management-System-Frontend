(function (module) {
    mifosX.models = _.extend(module, {
        ClientStatus: function () {

            this.getStatus = function (status) {
                return this.statusTypes[status];
            };

            this.allStatusTypes = function () {
                return Object.keys(this.statusTypes);
            };

            this.statusKnown = function (status) {
                return this.allStatusTypes().indexOf(status) > -1;
            };

            this.statusTypes = {
                "Pending": [
                    {
                        name: "label.button.edit",
                        href: "#/editclient",
                        icon: "fa fa-edit",
                        taskPermissionName: "UPDATE_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-default",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    },
                    {
                        name: "label.button.activate",
                        href: "#/client",
                        subhref: "activate",
                        icon: "fa fa-check",
                        taskPermissionName: "ACTIVATE_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-primary",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    },
                    {
                        name: "label.button.close",
                        href: "#/client",
                        subhref: "close",
                        icon: "fa fa-remove-circle",
                        taskPermissionName: "CLOSE_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: true
                    },
                    {
                        name: "label.button.reject",
                        href: "#/client",
                        subhref: "reject",
                        icon: "fa fa-times-circle-o",
                        taskPermissionName: "REJECT_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    }
                ],
                "Closed":[
                    {
                        name: "label.button.reactivate",
                        href: "#/client",
                        subhref: "reactivate",
                        icon: "fa fa-check",
                        taskPermissionName: "REACTIVATE_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-primary",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    }

                ],
                "Rejected":[
                    {
                        name: "label.button.undoReject",
                        href: "#/client",
                        subhref: "undoReject",
                        icon: "icon-ok-sign",
                        taskPermissionName: "UNDOREJECT_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    }

                ],
                "Withdrawn":[
                    {
                        name: "label.button.undoWithdrawn",
                        href: "#/client",
                        subhref: "undoWithdrawn",
                        icon: "icon-ok-sign",
                        taskPermissionName: "UNDOWITHDRAWAL_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    }


                ],
                "Active": [
                    {
                        name: "label.button.edit",
                        href: "#/editclient",
                        icon: "fa fa-edit",
                        taskPermissionName: "UPDATE_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-default",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    },
                    // "New Loan" (#/newclientloanaccount) removed: the onboarding
                    // "New Loan Wizard" button in viewclient.html is the main action.
                    // {
                    //     name: "label.button.newsaving",
                    //     href: "#/new_client_saving_application",
                    //     icon: "fa fa-plus",
                    //     taskPermissionName: "CREATE_SAVINGSACCOUNT"
                    // },
                    // {
                    //     name: "label.button.newcharge",
                    //     href: "#/viewclient",
                    //     subhref: "addcharge",
                    //     icon: "fa fa-plus",
                    //     taskPermissionName: "CREATE_CLIENTCHARGE"
                    // },
                    // {
                    //     name: "label.button.transferclient",
                    //     href: "#/transferclient",
                    //     icon: "fa fa-arrow-right",
                    //     taskPermissionName: "PROPOSETRANSFER_CLIENT"
                    // },
                    {
                        name: "label.button.close",
                        href: "#/client",
                        subhref: "close",
                        icon: "fa fa-times-circle-o",
                        taskPermissionName: "CLOSE_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    },

                ],
                "Transfer in progress": [
                    {
                        name: "label.button.accepttransfer",
                        href: "#/client",
                        subhref: "acceptclienttransfer",
                        icon: "fa fa-check",
                        taskPermissionName: "ACCEPTTRANSFER_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-primary",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    },
                    {
                        name: "label.button.rejecttransfer",
                        href: "#/client",
                        subhref: "rejecttransfer",
                        icon: "fa fa-times",
                        taskPermissionName: "REJECTTRANSFER_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    },
                    {
                        name: "label.button.undotransfer",
                        href: "#/client",
                        subhref: "undotransfer",
                        icon: "fa fa-undo",
                        taskPermissionName: "WITHDRAWTRANSFER_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    }
                ],
                "Transfer on hold": [
                    {
                        name: "label.button.undotransfer",
                        href: "#/client",
                        subhref: "undotransfer",
                        icon: "fa fa-undo",
                        taskPermissionName: "WITHDRAWTRANSFER_CLIENT",
                        // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                        btnClass: "btn-danger-outline",
                        // inMore: true = not shown on the client page (its "More" menu was removed)
                        inMore: false
                    }
                ],
                "Assign Staff": {
                    name: "label.button.assignstaff",
                    href: "#/client",
                    subhref: "assignstaff",
                    icon: "fa fa-user",
                    taskPermissionName: "ASSIGNSTAFF_CLIENT",
                    // UI role: btn-primary (one main action), btn-default, btn-danger-outline (close/reject/undo)
                    btnClass: "btn-default",
                    // inMore: true = not shown on the client page (its "More" menu was removed)
                    inMore: true
                }
            }
        }
    });
}(mifosX.models || {}));