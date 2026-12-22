# Form Label Capitalization Audit

**Rule checked:** every word in a form label starts with a capital letter (including the second and later words).

**Scope:** the visible text of every `<label>` element in `app/views/**/*.html` (376 templates). Translation keys were resolved against `app/global-translations/locale-en.json`; hard-coded label text was checked as written. Hover tooltips (`label.tooltip.*`) are excluded because they are help paragraphs, not labels.

## Summary

| | Count |
|---|---|
| Distinct label keys used in forms | 591 |
| Keys that fail the rule | 275 |
| ...of which fail only because of a connector word (of, to, on, by, from…) | 33 |
| ...of which are sentence-style (questions, instructions) | 23 |
| Hard-coded (untranslated) labels that fail | 4 |
| Templates affected | 164 |
| Keys used in a label but missing from locale-en.json | 3 |

Fixing a value in `locale-en.json` fixes the label on every form that uses that key, so the fix list is per key, not per form. Keys are grouped under the screen area of the first template that uses them; the "Used In" column shows up to three templates.

## Labels To Fix, By Screen Area

### accounting (23)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.accountname` | Account name | Account Name | accounting/createglaccounting.html, accounting/editglaccounting.html |
| `label.input.accounttype` | Account type | Account Type | accounting/createglaccounting.html, accounting/editglaccounting.html, accounttransfers/make_accounttransfer.html |
| `label.input.accountusage` | Account usage | Account Usage | accounting/createglaccounting.html, accounting/editglaccounting.html |
| `label.input.accountingrulename` | Accounting rule name | Accounting Rule Name | accounting/acc_rule_form_body.html, accounting/journalentry_posting.html |
| `label.input.accountingrules` | Accounting rules | Accounting Rules | accounting/freqposting.html |
| `label.input.allowMultipleCreditEntries` | Allow multiple credit entries | Allow Multiple Credit Entries | accounting/acc_rule_form_body.html |
| `label.input.allowMultipleDebitEntries` | Allow multiple debit entries | Allow Multiple Debit Entries | accounting/acc_rule_form_body.html |
| `label.input.availablecredittags` | Available credit tags | Available Credit Tags | accounting/acc_rule_form_body.html |
| `label.input.availabledebittags` | Available debit tags | Available Debit Tags | accounting/acc_rule_form_body.html |
| `label.input.closingdate` | Closing date | Closing Date | accounting/createclosure.html |
| `label.createdby` | Created by | Created By | accounting/view_transactions.html |
| `label.createdon` | Created on | Created On | accounting/view_transactions.html |
| `label.input.date.of.opening.balances` | Date of opening balances | Date Of Opening Balances | accounting/openingbalances.html |
| `label.input.financial.activity.type` | Financial activity | Financial Activity | accounting/add_financial_accounting_mapping.html, accounting/edit_financial_activity_mapping.html |
| `label.input.glcode` | GL code | GL Code | accounting/createglaccounting.html, accounting/editglaccounting.html |
| `label.input.manualentriesallowed` | Manual entries allowed | Manual Entries Allowed | accounting/createglaccounting.html, accounting/editglaccounting.html |
| `label.input.opening.balances.contra.account` | Opening balances contra | Opening Balances Contra | accounting/openingbalances.html |
| `label.input.paymenttype` | Payment types | Payment Types | accounting/freqposting.html, accounting/journalentry_posting.html, loans/glimloanaccountactions.html (+5) |
| `label.input.referencenumber` | Reference number | Reference Number | accounting/freqposting.html, accounting/journalentry_posting.html |
| `label.input.routingcode` | Routing code | Routing Code | accounting/freqposting.html, accounting/journalentry_posting.html, deposits/fixed/fixed_deposit_account_actions.html (+6) |
| `label.input.selectedcredittags` | Selected credit tags | Selected Credit Tags | accounting/acc_rule_form_body.html |
| `label.input.selecteddebittags` | Selected debit tags | Selected Debit Tags | accounting/acc_rule_form_body.html |
| `label.input.transactiondate` | Transaction date | Transaction Date | accounting/freqposting.html, accounting/journalentry_posting.html, accounting/view_transactions.html (+4) |

### accounttransfers (2)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.heading.recurrencetype` | Recurrence type | Recurrence Type | accounttransfers/create_standinginstruction.html, accounttransfers/edit_standinginstruction.html |
| `label.heading.validfrom` | Validity from | Validity From | accounttransfers/create_standinginstruction.html, accounttransfers/edit_standinginstruction.html |

### adhocquery (3)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.runreporteverydays` | days | Days | adhocquery/createadhocquery.html, adhocquery/editadhocquery.html |
| `label.input.tablename` | Insert Into table | Insert Into Table | adhocquery/createadhocquery.html, adhocquery/editadhocquery.html |
| `label.input.runreportevery` | Run report every | Run Report Every | adhocquery/createadhocquery.html, adhocquery/editadhocquery.html |

### administration (5)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.autogeneratepassword` | Auto generate password | Auto Generate Password | administration/createuser.html, selfservice/createuser.html |
| `label.input.dateformat` | Date format | Date Format | administration/usersettings.html |
| `label.input.firstname` | First name | First Name | administration/createuser.html, administration/edituser.html, administration/userFormDialog.html (+7) |
| `label.input.lastname` | Last name | Last Name | administration/createuser.html, administration/edituser.html, administration/userFormDialog.html (+7) |
| `label.input.repeatpassword` | Repeat password | Repeat Password | administration/createuser.html, administration/viewuser.html, profile.html (+1) |

### centers (8)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.activationdate` | Activation date | Activation Date | centers/createcenter.html, centers/editcenter.html, clients/createclient.html (+5) |
| `label.input.closuredate` | Closure date | Closure Date | centers/closecenter.html, groups/closegroup.html, organization/smscampaigns/viewsmscampaign.html |
| `label.input.closurereason` | Closure reason | Closure Reason | centers/closecenter.html |
| `label.input.enteractivationdate` | Enter activation date: | Enter Activation Date: | centers/editcenter.html, groups/editgroup.html |
| `label.input.meetingdate` | Meeting date | Meeting Date | centers/centerattendance.html, groups/groupattendance.html |
| `label.input.searchforgroup` | Search for a group | Search For A Group | centers/managegroupmembers.html |
| `label.input.select.groups` | Select and add groups | Select And Add Groups | centers/createcenter.html |
| `label.input.submittedon` | Submitted on | Submitted On | centers/createcenter.html, clients/createclient.html, clients/editclient.html (+18) |

### clients (8)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.chargecalculation` | Charge calculation | Charge Calculation | clients/addnewclientcharge.html, deposits/fixed/add_new_fixed_deposit_charge.html, deposits/recurring/add_new_recurring_deposit_charge.html (+4) |
| `label.input.chargetimetype` | Charge time type | Charge Time Type | clients/addnewclientcharge.html, deposits/fixed/add_new_fixed_deposit_charge.html, deposits/recurring/add_new_recurring_deposit_charge.html (+3) |
| `label.input.dateofbirth` | Date of Birth | Date Of Birth | clients/addfamilymembers.html, clients/createclient.html, clients/editclient.html (+2) |
| `label.input.dueforcollectedon` | Due for collection on: | Due For Collection On: | clients/addnewclientcharge.html, deposits/fixed/add_new_fixed_deposit_charge.html, deposits/recurring/add_new_recurring_deposit_charge.html (+3) |
| `label.input.mobilenumber` | Mobile number | Mobile Number | clients/createclient.html, clients/editclient.html, onboarding/onboarding.html |
| `label.input.opensavingsproduct` | Open Savings account | Open Savings Account | clients/createclient.html |
| `label.input.selectfile` | Select file | Select File | clients/addclientdocument.html, clients/addclientidentifierdocument.html, loans/addloandocument.html |
| `label.input.transfer.date` | Transfer date | Transfer Date | clients/transferclient.html |

### collection (3)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.branchoffice` | Branch office | Branch Office | collection/collectionsheet.html, collection/individualcollectionsheet.html |
| `label.input.meetingcalendar` | Meeting calendar | Meeting Calendar | collection/collectionsheet.html |
| `label.input.repaymentdate` | Repayment date | Repayment Date | collection/individualcollectionsheet.html |

### deposits (18)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.checkbox.adjustAdvanceTowardsFuturePayments` | Adjust advance payments toward future installments | Adjust Advance Payments Toward Future Installments | deposits/recurring/edit_account_application.html, deposits/recurring/newapplication.html, products/createrecurringdepositproduct.html (+1) |
| `label.input.inmultiplesof` | And thereafter, In Multiples of | And Thereafter, In Multiples Of | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+5) |
| `label.checkbox.applypreclosurepenalinterest` | Apply penal interest (less) | Apply Penal Interest (Less) | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+5) |
| `label.input.daysinyears` | Days in year | Days In Year | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+15) |
| `label.input.same.as.group.meeting` | Deposit Frequency Same as Group/Center meeting | Deposit Frequency Same As Group/Center Meeting | deposits/recurring/edit_account_application.html, deposits/recurring/newapplication.html |
| `label.input.deposit.start.date` | Deposit Start date | Deposit Start Date | deposits/recurring/edit_account_application.html, deposits/recurring/newapplication.html |
| `label.input.dueon` | Due on | Due On | deposits/fixed/add_new_fixed_deposit_charge.html, deposits/recurring/add_new_recurring_deposit_charge.html, loans/addloancharge.html (+1) |
| `label.input.fieldofficer` | Field officer | Field Officer | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+6) |
| `label.input.interestcalculatedusing` | Interest calculated using | Interest Calculated Using | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+12) |
| `label.input.interestcompoundingperiod` | Interest compounding period | Interest Compounding Period | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+12) |
| `label.input.interestpostingperiod` | Interest posting period | Interest Posting Period | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+12) |
| `label.input.linksavings` | Link savings | Link Savings | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, loans/editloanaccount.html (+2) |
| `label.input.lockinPeriodFrequency` | Lock-in period | Lock-In Period | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html, deposits/recurring/edit_account_application.html (+16) |
| `label.input.paymentdate` | Payment date | Payment Date | deposits/fixed/fixed_deposit_account_actions.html, deposits/recurring/recurring_deposit_account_actions.html, loans/glimloanaccountactions.html (+5) |
| `label.input.paymentypeid` | Payment type id | Payment Type Id | deposits/fixed/fixed_deposit_account_actions.html, deposits/recurring/recurring_deposit_account_actions.html, products/shareproductactions.html |
| `label.input.showpaymentdetails` | Show payment details | Show Payment Details | deposits/fixed/fixed_deposit_account_actions.html, deposits/recurring/recurring_deposit_account_actions.html, products/shareproductactions.html (+1) |
| `label.input.transfer.to.savings` | Transfer to Savings | Transfer To Savings | deposits/fixed/fixed_deposit_account_actions.html, deposits/recurring/recurring_deposit_account_actions.html |
| `label.input.trasfertosavings` | Trasfer Interest to Linked Savings Account | Trasfer Interest To Linked Savings Account | deposits/fixed/edit_account_application.html, deposits/fixed/newapplication.html |

### groups (10)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.addclients` | Add clients | Add Clients | groups/creategroup.html |
| `label.input.availableclients` | Available clients | Available Clients | groups/transferclients.html |
| `label.input.closurereasons` | Closure reasons | Closure Reasons | groups/closegroup.html |
| `label.input.destinationgroup` | Destination group | Destination Group | groups/transferclients.html |
| `label.input.inheritgrouploanofficer` | Inherit group loan officer | Inherit Group Loan Officer | groups/transferclients.html |
| `label.input.meetingstartdate` | Meeting start date | Meeting Start Date | groups/attachmeeting.html |
| `label.input.repeatsevery` | Repeats every | Repeats Every | groups/attachmeeting.html, groups/editmeeting.html, organization/smscampaigns/createsmscampaign.html (+2) |
| `label.input.searchformember` | Search for a member | Search For A Member | groups/membermanage.html |
| `label.input.selectedclients` | Selected clients | Selected Clients | groups/transferclients.html |
| `label.input.calendar.changes.effective.from` | The above changes are effective from: | The Above Changes Are Effective From: | groups/editmeeting.html |

### loans (56)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.adjustinterestrates` | Adjust interest rates for remainder of loan | Adjust Interest Rates For Remainder Of Loan | loans/rescheduleloans.html, loans/viewreschedulerequest.html |
| `label.input.interest.recalculation.reschdule.strategy` | Advance payments adjustment type | Advance Payments Adjustment Type | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.arearstolerance` | Arrears tolerance | Arrears Tolerance | loans/editloanaccount.html, loans/newloanaccount.html, products/createloanproduct.html (+1) |
| `label.input.assignmentdate` | Assignment date | Assignment Date | loans/assignloanofficer.html, organization/bulkloan.html, savings/assignsavingsofficer.html |
| `label.input.change.fixed.principal.percentage.per.installment` | Change Fixed Principal % per instalment | Change Fixed Principal % Per Instalment | loans/rescheduleloans.html, loans/viewreschedulerequest.html |
| `label.input.chargetime` | Charge time | Charge Time | loans/addloancharge.html |
| `label.input.loanIdToClose` | Choose loan to close | Choose Loan To Close | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.collateraltype` | Collateral type | Collateral Type | loans/addloancollateral.html, onboarding/onboarding.html |
| `label.input.createStandingInstruction` | Create standing instructions at disbursement | Create Standing Instructions At Disbursement | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.dayofmonth` | Day of the Month | Day Of The Month | loans/AdjustRepaymentSchdule.html |
| `label.input.daysinmonth` | Days in month | Days In Month | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.disbursementon` | Disbursement on | Disbursement On | loans/editloanaccount.html, loans/newglimaccount.html, loans/newjlgloanaccount.html (+2) |
| `label.input.duedate` | Due date | Due Date | loans/AdjustRepaymentSchdule.html, products/createcharge.html, products/editcharge.html |
| `label.input.emi.change.upto` | EMI change End Date | EMI Change End Date | loans/rescheduleloans.html |
| `label.input.existingclient` | Existing client | Existing Client | loans/guarantor.html |
| `label.input.expecteddisbursementon` | Expected disbursement on | Expected Disbursement On | loans/editloanaccount.html, loans/glimloanaccountactions.html, loans/loanaccountactions.html (+1) |
| `label.input.firstrepaymenton` | First repayment on | First Repayment On | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html (+1) |
| `label.input.fixed.pricipal.percentage.per.installment` | Fixed Principal % per instalment | Fixed Principal % Per Instalment | loans/editloanaccount.html, loans/newloanaccount.html, products/createloanproduct.html (+1) |
| `label.input.frequenc.date.for.compounding` | Frequency Date for compounding | Frequency Date For Compounding | loans/editloanaccount.html |
| `label.input.frequenc.date.for.recalculte.outstanding.principal` | Frequency Date for recalculation | Frequency Date For Recalculation | loans/editloanaccount.html |
| `label.input.frequency.for.compounding` | Frequency for compounding | Frequency For Compounding | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.frequency.for.recalculte.outstanding.principal` | Frequency for recalculate Outstanding Principal | Frequency For Recalculate Outstanding Principal | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.frequenc.interval.for.compounding` | Frequency Interval for compounding | Frequency Interval For Compounding | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.frequenc.interval.for.recalculte.outstanding.principal` | Frequency Interval for recalculation | Frequency Interval For Recalculation | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.fromdate` | From date | From Date | loans/AdjustRepaymentSchdule.html, loans/viewloanaccountdetails.html, organization/createholiday.html (+3) |
| `label.input.hide.accrual.transactions` | Hide accruals | Hide Accruals | loans/viewloanaccountdetails.html |
| `label.input.installemtrescheduledto` | Installment Rescheduled to | Installment Rescheduled To | loans/rescheduleloans.html |
| `label.input.interest` | Interest amount | Interest Amount | loans/glimloanaccountactions.html, loans/loanaccountactions.html |
| `label.input.interestcalculationperiod` | Interest calculation period | Interest Calculation Period | loans/editloanaccount.html, loans/newloanaccount.html, onboarding/onboarding.html (+2) |
| `label.input.interestchargedfrom` | Interest charged from | Interest Charged From | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html |
| `label.input.interestfreeperiod` | Interest free period | Interest Free Period | loans/editloanaccount.html, loans/newloanaccount.html, products/createloanproduct.html (+1) |
| `label.input.interestmethod` | Interest method | Interest Method | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html (+3) |
| `label.input.interest.recalculation.compounding.method` | Interest recalculation compounding on | Interest Recalculation Compounding On | loans/editloanaccount.html, products/createloanproduct.html, products/editloanproduct.html |
| `label.input.introduceGracePeriods` | Introduce Mid-term grace periods | Introduce Mid-Term Grace Periods | loans/rescheduleloans.html, loans/viewreschedulerequest.html |
| `label.input.loanofficer` | Loan officer | Loan Officer | loans/editloanaccount.html, loans/newglimaccount.html, loans/newjlgloanaccount.html (+1) |
| `label.input.loanpurpose` | Loan purpose | Loan Purpose | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.loanterm` | Loan term | Loan Term | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html (+1) |
| `label.input.outstandingloanbalance` | Maximum allowed outstanding balance | Maximum Allowed Outstanding Balance | loans/editloanaccount.html, loans/newloanaccount.html, products/createloanproduct.html (+1) |
| `label.input.new.fixed.principal.percentage.per.installment` | New Fixed Principal % per instalment | New Fixed Principal % Per Instalment | loans/rescheduleloans.html |
| `label.input.nominalinterestrate` | Nominal interest rate | Nominal Interest Rate | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html (+3) |
| `label.input.noofnewrepayments` | Number Of new Repayments | Number Of New Repayments | loans/rescheduleloans.html |
| `label.input.numofrepayments` | Number of repayments | Number Of Repayments | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html (+3) |
| `label.input.oninterestpayment` | On interest payment | On Interest Payment | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.onprincipalpayment` | On principal payment | On Principal Payment | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.invaliddaterange` | Please select a valid date range | Please Select A Valid Date Range | loans/AdjustRepaymentSchdule.html |
| `label.input.rescheduleReasonId` | Reason for Rescheduling | Reason For Rescheduling | loans/rescheduleloans.html |
| `label.input.repaidevery` | Repaid every | Repaid Every | loans/editloanaccount.html, loans/newglimaccount.html, loans/newloanaccount.html (+3) |
| `label.input.repaymentstrategy` | Repayment strategy | Repayment Strategy | loans/editloanaccount.html, loans/newloanaccount.html, onboarding/onboarding.html (+2) |
| `label.input.installmentOn` | Reschedule from Installment On | Reschedule From Installment On | loans/rescheduleloans.html |
| `label.input.residence` | Residence phone # | Residence Phone # | loans/editguarantor.html, loans/guarantor.html |
| `label.selectcharge` | Select charge | Select Charge | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.syncdisbursementdatewithmeeting` | Sync disbursement date with meeting | Sync Disbursement Date With Meeting | loans/editloanaccount.html, loans/newglimaccount.html, loans/newjlgloanaccount.html (+1) |
| `label.input.syncrepaymentswithmeeting` | Sync repayments with meeting | Sync Repayments With Meeting | loans/editloanaccount.html, loans/newloanaccount.html |
| `label.input.todate` | To date | To Date | loans/AdjustRepaymentSchdule.html, loans/viewloanaccountdetails.html, organization/createholiday.html (+3) |
| `label.input.toloanofficer` | To loan officer | To Loan Officer | loans/assignloanofficer.html, organization/bulkloan.html |
| `label.input.transactionamount` | Transaction amount | Transaction Amount | loans/glimloanaccountactions.html, loans/loanaccountactions.html, onboarding/onboarding.html (+4) |

### onboarding (18)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.onboarding.approvenow` | Approve the loan now | Approve The Loan Now | onboarding/onboarding.html |
| `label.input.approvedamount` | Approved amount | Approved Amount | onboarding/onboarding.html |
| `label.input.approvedondate` | Approved on | Approved On | onboarding/onboarding.html |
| `label.button.onboarding.attachfile` | Attach file | Attach File | onboarding/onboarding.html |
| `label.input.onboarding.bookingamount` | Booking amount | Booking Amount | onboarding/onboarding.html |
| `label.button.onboarding.changecustomer` | Change customer | Change Customer | onboarding/onboarding.html |
| `label.input.onboarding.disbursenow` | Disburse the loan now | Disburse The Loan Now | onboarding/onboarding.html |
| `label.input.disbursedondate` | Disbursed on Date | Disbursed On Date | onboarding/onboarding.html |
| `label.input.uniqueid` | Document number | Document Number | onboarding/onboarding.html |
| `label.input.onboarding.evaluationamount` | Evaluation amount | Evaluation Amount | onboarding/onboarding.html |
| `label.input.onboarding.expiredon` | Expires on | Expires On | onboarding/onboarding.html |
| `label.input.graceonprincipalpayment` | Grace on principal (periods) | Grace On Principal (Periods) | onboarding/onboarding.html |
| `label.input.onboarding.idnumber` | ID number | ID Number | onboarding/onboarding.html |
| `label.input.onboarding.idtype` | ID type | ID Type | onboarding/onboarding.html |
| `label.input.onboarding.issuedon` | Issued on | Issued On | onboarding/onboarding.html |
| `label.onboarding.customer.search` | Search customer | Search Customer | onboarding/onboarding.html |
| `label.input.onboarding.searchcustomer` | Search customer by name | Search Customer By Name | onboarding/onboarding.html |
| `label.input.stateProvince` | State / province | State / Province | onboarding/onboarding.html |

### organization (11)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.applicableoffices` | Applicable offices | Applicable Offices | organization/createholiday.html |
| `label.input.teller.cashier.startTime` | From (time) | From (Time) | organization/cashmgmt/createCashier.html, organization/cashmgmt/editcashier.html |
| `label.input.fromloanofficer` | From loan officer | From Loan Officer | organization/bulkloan.html |
| `label.input.mobileNo` | Mobile Number for SMS | Mobile Number For SMS | organization/createemployee.html, organization/editemployee.html |
| `label.input.openedon` | Opened on | Opened On | organization/createoffice.html, organization/editoffice.html |
| `label.input.parentoffice` | Parent office | Parent Office | organization/createoffice.html, organization/editoffice.html |
| `label.input.paymentsDueOnHolidays` | Payments due on non working days | Payments Due On Non Working Days | organization/workingdays.html |
| `label.input.reactivationdate` | Re-Activation date | Re-Activation Date | organization/smscampaigns/viewsmscampaign.html |
| `label.input.repaymentsheduleto` | Repayment scheduled to | Repayment Scheduled To | organization/createholiday.html, organization/editholiday.html |
| `label.input.selectexcelfile` | Select Excel file | Select Excel File | organization/bulkimport/bulkimportcenters.html, organization/bulkimport/bulkimportclients.html, organization/bulkimport/bulkimportcoa.html (+15) |
| `label.input.teller.cashier.endTime` | Till (time) | Till (Time) | organization/cashmgmt/createCashier.html, organization/cashmgmt/editcashier.html |

### products (64)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.periodicaccrual` | Accrual (periodic) | Accrual (Periodic) | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.upfrontaccrual` | Accrual (upfront) | Accrual (Upfront) | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.allowdividendsforinactiveclients` | Allow dividends for inactive clients | Allow Dividends For Inactive Clients | products/createshareproduct.html, products/editshareproduct.html, shares/createshareaccount.html (+1) |
| `label.input.candefineinstallmentamount` | Allow fixing of the installment amount | Allow Fixing Of The Installment Amount | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.allowedproducts` | Allowed products | Allowed Products | products/productmix/addproductmix.html, products/productmix/editproductmix.html |
| `label.input.applywithdrawalfeefortransfers` | Apply withdrawal fee for transfers | Apply Withdrawal Fee For Transfers | products/editsavingproduct.html, savings/gsimapplication.html, savings/new_saving_account_application.html |
| `label.input.withdrawalfeefortransfers` | Apply Withdrawal fee for transfers | Apply Withdrawal Fee For Transfers | products/createsavingproduct.html, savings/addNewMemberToGSIM.html, savings/edit_gsim_account_application.html (+1) |
| `label.input.chargepaymentby` | Charge payment by | Charge Payment By | products/createcharge.html, products/editcharge.html |
| `label.input.chargesappliesto` | Charges applies to | Charges Applies To | products/createcharge.html, products/createrate.html, products/editcharge.html |
| `label.input.closedate` | Close date | Close Date | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.currencyinmultiplesof` | Currency in multiples of | Currency In Multiples Of | products/createloanproduct.html, products/editloanproduct.html, savings/addNewMemberToGSIM.html (+6) |
| `label.input.decimalplaces` | Decimal places | Decimal Places | products/createfixeddepositproduct.html, products/createloanproduct.html, products/createrecurringdepositproduct.html (+7) |
| `label.input.enddate` | End date | End Date | products/tax/EditTaxGroup.html, products/tax/ViewTaxGroup.html, system/entitytoentitymapping.html |
| `label.input.enforceMinRequiredBalance` | Enforce minimum balance | Enforce Minimum Balance | products/createsavingproduct.html, products/editsavingproduct.html |
| `label.input.floatinginterestrate` | Floating interest rate | Floating Interest Rate | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.fundsource` | Fund source | Fund Source | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.includeinborrowerloancounter` | Include in customer loan counter | Include In Customer Loan Counter | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.incomefromcharges` | Income from charge | Income From Charge | products/createcharge.html, products/editcharge.html |
| `label.input.incomefromfees` | Income from fees | Income From Fees | products/createfixeddepositproduct.html, products/createloanproduct.html, products/createrecurringdepositproduct.html (+7) |
| `label.input.incomefrominterest` | Income from Interest | Income From Interest | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.incomefrompenalties` | Income from penalties | Income From Penalties | products/createfixeddepositproduct.html, products/createloanproduct.html, products/createrecurringdepositproduct.html (+5) |
| `label.input.recoverypayments` | Income from Recovery Repayments | Income From Recovery Repayments | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.installmentinmultiplesof` | Installment in multiples of | Installment In Multiples Of | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.interestonsavings` | Interest on savings | Interest On Savings | products/createfixeddepositproduct.html, products/createrecurringdepositproduct.html, products/createsavingproduct.html (+3) |
| `label.input.arrearsbasedonoriginalschedule` | Is Arrears recognization based on original schedule | Is Arrears Recognization Based On Original Schedule | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.interestratechart.primary.grouping.amount` | Is primary grouping by Amount | Is Primary Grouping By Amount | products/createfixeddepositproduct.html, products/createinterestratechart.html, products/createrecurringdepositproduct.html (+3) |
| `label.input.withholdtax` | Is Withhold tax applicable | Is Withhold Tax Applicable | products/createfixeddepositproduct.html, products/createrecurringdepositproduct.html, products/createsavingproduct.html (+3) |
| `label.input.loanportfolio` | Loan portfolio | Loan Portfolio | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.loseswrittenoff` | Losses written off | Losses Written Off | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.marketpriceperiods` | Market price periods | Market Price Periods | products/createshareproduct.html, products/editshareproduct.html |
| `label.input.maxtranchecount` | Maximum Tranche count | Maximum Tranche Count | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.minRequiredBalance` | Minimum balance | Minimum Balance | products/createsavingproduct.html, products/editsavingproduct.html, savings/addNewMemberToGSIM.html (+4) |
| `label.input.minimum.guarantee.from.guarantor` | Minimum Guarantee from Guarantor Funds: (%) | Minimum Guarantee From Guarantor Funds: (%) | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.minimum.guarantee.from.own.funds` | Minimum Guarantee from Own Funds: (%) | Minimum Guarantee From Own Funds: (%) | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.minimumopeningbalance` | Minimum opening balance | Minimum Opening Balance | products/createsavingproduct.html, products/editsavingproduct.html, savings/addNewMemberToGSIM.html (+4) |
| `label.input.multiplesof` | Multiples of | Multiples Of | products/createfixeddepositproduct.html, products/createrecurringdepositproduct.html, products/createsavingproduct.html (+5) |
| `label.input.freewithdrawalfrequency` | No. of Free Withdrawals | No. Of Free Withdrawals | products/createcharge.html, products/editcharge.html |
| `label.input.nominalannualinterestrate` | Nominal annual interest | Nominal Annual Interest | products/createsavingproduct.html, products/editsavingproduct.html, savings/addNewMemberToGSIM.html (+4) |
| `label.input.nominalannualinterestrateoverdraft` | Nominal annual interest for overdraft | Nominal Annual Interest For Overdraft | products/createsavingproduct.html, products/editsavingproduct.html, savings/addNewMemberToGSIM.html (+4) |
| `label.heading.interestRateCycleVariations` | Nominal Interest Rate by loan cycle | Nominal Interest Rate By Loan Cycle | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.daysToDormancy` | Number of Days to Dormant sub-status | Number Of Days To Dormant Sub-Status | products/createsavingproduct.html, products/editsavingproduct.html |
| `label.input.daysToEscheat` | Number of Days to Escheat | Number Of Days To Escheat | products/createsavingproduct.html, products/editsavingproduct.html |
| `label.input.daysToInactive` | Number of Days to Inactive sub-status | Number Of Days To Inactive Sub-Status | products/createsavingproduct.html, products/editsavingproduct.html |
| `label.heading.numerOfRepaymentCycleVariations` | Number of Repayments by loan cycle | Number Of Repayments By Loan Cycle | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.overpaymentliability` | Over payment liability | Over Payment Liability | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.preclose.interest.calculation.strategy` | Pre-closure interest calculation rule | Pre-Closure Interest Calculation Rule | products/createloanproduct.html, products/editloanproduct.html |
| `label.heading.principalCycleVariations` | Principal by loan cycle | Principal By Loan Cycle | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.thresholdforlastinstallment` | Principal Threshold (%) for Last Instalment | Principal Threshold (%) For Last Instalment | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.productname` | Product name | Product Name | products/createfixeddepositproduct.html, products/createloanproduct.html, products/createrecurringdepositproduct.html (+7) |
| `label.heading.rateappliesto` | Rate applies to | Rate Applies To | products/editrate.html |
| `label.input.restrictedproducts` | Restricted products | Restricted Products | products/productmix/addproductmix.html, products/productmix/editproductmix.html |
| `label.input.savingcontrol` | Saving control | Saving Control | products/createfixeddepositproduct.html, products/createrecurringdepositproduct.html, products/createsavingproduct.html (+3) |
| `label.input.savingreference` | Saving reference | Saving Reference | products/createfixeddepositproduct.html, products/createrecurringdepositproduct.html, products/createsavingproduct.html (+3) |
| `label.input.savingstransfersinsuspenpense` | Savings transfers in suspense | Savings Transfers In Suspense | products/createfixeddepositproduct.html, products/createrecurringdepositproduct.html, products/createsavingproduct.html (+3) |
| `label.input.selectproduct` | Select product | Select Product | products/productmix/addproductmix.html |
| `label.input.sharereference` | Share reference | Share Reference | products/createshareproduct.html, products/editshareproduct.html |
| `label.input.sharecontrol` | Share Suspense control | Share Suspense Control | products/createshareproduct.html, products/editshareproduct.html |
| `label.input.sharesperclient` | Shares per Client | Shares Per Client | products/createshareproduct.html, products/editshareproduct.html |
| `label.input.totalsharestobeissue` | Shares to be issued | Shares To Be Issued | products/createshareproduct.html, products/editshareproduct.html |
| `label.input.product.shortname` | Short name | Short Name | products/createfixeddepositproduct.html, products/createloanproduct.html, products/createrecurringdepositproduct.html (+7) |
| `label.input.startdate` | Start date | Start Date | products/createloanproduct.html, products/editloanproduct.html, products/tax/CreateTaxComponent.html (+6) |
| `label.input.useborrowerloancounter` | Terms vary based on loan cycle | Terms Vary Based On Loan Cycle | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.totalnumberofshares` | Total Number of Shares | Total Number Of Shares | products/createshareproduct.html, products/editshareproduct.html, shares/createshareaccount.html (+2) |
| `label.input.transfersinsuspense` | Transfer in suspense | Transfer In Suspense | products/createloanproduct.html, products/editloanproduct.html |

### savings (3)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.heading.loanaccountnum` | Loan account number | Loan Account Number | savings/list_onhold_transactions.html |
| `label.heading.savingsaccountno` | Savings account# | Savings Account# | savings/list_onhold_transactions.html |
| `label.input.loanofficerunassigneddate` | Unassigned on | Unassigned On | savings/unassignsavingsofficer.html |

### search (3)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.adhoc.search.loanoutstanding.percentage` | Loan outstanding percentage | Loan Outstanding Percentage | search/advsearch.html |
| `label.input.adhoc.search.loanstatus` | Loan status | Loan Status | search/advsearch.html |
| `label.input.date.filter` | Select date type: | Select Date Type: | search/advsearch.html |

### system (14)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.addcolumns` | Add columns | Add Columns | system/createdatatable.html, system/editdatatable.html |
| `label.input.addPrefix` | Add Prefix to Account | Add Prefix To Account | system/addaccountnumberpreferences.html, system/editaccountnumberpreferences.html, system/viewaccountnumberpreferences.html |
| `label.input.apptablename` | Application table name | Application Table Name | system/createdatatable.html, system/editdatatable.html |
| `label.input.codename` | Code name | Code Name | system/addcode.html |
| `label.input.cornexpression` | Cron expression | Cron Expression | system/editschedulerjob.html |
| `label.input.datatablename` | Data table name | Data Table Name | system/createdatatable.html, system/editdatatable.html |
| `label.input.hooktemplate` | Hook template | Hook Template | system/addhook.html, system/edithook.html |
| `label.input.jobname` | Job name | Job Name | system/editschedulerjob.html |
| `label.input.multirow` | Multi row | Multi Row | system/createdatatable.html |
| `label.input.reportcategory` | Report category | Report Category | system/createreport.html, system/editreport.html |
| `label.input.reportname` | Report name | Report Name | system/createreport.html, system/editreport.html |
| `label.input.reportsubtype` | Report sub type | Report Sub Type | system/createreport.html, system/editreport.html |
| `label.input.reporttype` | Report type | Report Type | system/createreport.html, system/editreport.html |
| `label.input.userreportui` | User report (UI) | User Report (UI) | system/createreport.html, system/editreport.html |

### templates (3)

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.mapperkey` | Mapper key | Mapper Key | templates/createtemplate.html, templates/edittemplate.html |
| `label.input.mappervalue` | Mapper value | Mapper Value | templates/createtemplate.html, templates/edittemplate.html |
| `label.input.templatename` | Template name | Template Name | templates/createtemplate.html, templates/edittemplate.html |

## Sentence-Style Labels

These read as questions or instructions. Under the rule as written they fail too; the proposed column applies the rule strictly, but you may prefer to keep them in sentence case.

| Key | Current | Proposed | Used In |
|---|---|---|---|
| `label.input.loan.account.moves.out.of.npa.only.on.arrears.completion` | Account moves out of NPA only after all arrears have been cleared? | Account Moves Out Of NPA Only After All Arrears Have Been Cleared? | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.isConfigLoanAttributes` | Allow overriding select terms and settings in loan accounts | Allow Overriding Select Terms And Settings In Loan Accounts | products/createloanproduct.html, products/editloanproduct.html |
| `label.areyousure` | Are you sure? | Are You Sure? | deposits/fixed/fixed_deposit_account_actions.html, deposits/recurring/recurring_deposit_account_actions.html, loans/glimloanaccountactions.html (+4) |
| `label.input.allowpartialperiodinterestcalcualtion` | Calculate interest for exact days in partial period | Calculate Interest For Exact Days In Partial Period | loans/editloanaccount.html, loans/newloanaccount.html, products/createloanproduct.html (+1) |
| `label.input.resetconfirmationtext` | Do you want to remove all your change done up to now and reset to the original schedule? | Do You Want To Remove All Your Change Done Up To Now And Reset To The Original Schedule? | loans/AdjustRepaymentSchdule.html |
| `label.input.extendTermForDailyRepayments` | Extend the term for loans following a daily repayment schedule | Extend The Term For Loans Following A Daily Repayment Schedule | organization/workingdays.html |
| `label.input.teller.cashier.fullDay` | Full day? | Full Day? | organization/cashmgmt/createCashier.html, organization/cashmgmt/editcashier.html |
| `label.input.is_active` | is Active ? | Is Active ? | administration/EditAddress.html, clients/createclient.html |
| `label.input.isCreditCheckMandatory` | Is credit check mandatory? | Is Credit Check Mandatory? | administration/MapCreditBureauToLP.html |
| `label.input.isDependent` | is Dependent? | Is Dependent? | clients/addfamilymembers.html, clients/editfamilymembers.html |
| `label.input.postInterestValidationOnClosure` | Is Interest Posting required  on closure date? | Is Interest Posting Required  On Closure Date? | savings/gsim_account_actions.html, savings/saving_account_actions.html |
| `label.input.isactivejob` | Is job active? | Is Job Active? | system/editschedulerjob.html |
| `label.input.isLoanOfficer` | Is loan officer? | Is Loan Officer? | organization/createemployee.html, organization/editemployee.html |
| `label.input.ispenalty` | Is penalty? | Is Penalty? | products/createcharge.html, products/editcharge.html |
| `label.input.isbaselendingrate` | Is this a base lending rate? | Is This A Base Lending Rate? | products/floatingrates/CreateFloatingRate.html, products/floatingrates/EditFloatingRate.html, products/floatingrates/ViewFloatingRate.html |
| `label.input.no.of.overdue.days.to.change.loan.into.npa` | Maximum number of days a loan may be overdue before becoming a NPA (non performing asset) | Maximum Number Of Days A Loan May Be Overdue Before Becoming A NPA (Non Performing Asset) | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.minimum.days.between.disbursal.and.first.repayment` | Minimum days between disbursal and first repayment date | Minimum Days Between Disbursal And First Repayment Date | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.stale` | No of days for Credit Check to be considered as stale | No Of Days For Credit Check To Be Considered As Stale | administration/MapCreditBureauToLP.html |
| `label.input.no.of.overdue.days.to.move.loan.into.arrears` | Number of days a loan may be overdue before moving into arrears | Number Of Days A Loan May Be Overdue Before Moving Into Arrears | products/createloanproduct.html, products/editloanproduct.html |
| `label.input.overridepasswordexpiry` | Override password expiry policy ? | Override Password Expiry Policy ? | administration/createuser.html, administration/edituser.html, selfservice/createuser.html |
| `label.input.payspenaltyportion` | Penalty charge will be paid along with this repayment | Penalty Charge Will Be Paid Along With This Repayment | loans/glimloanaccountactions.html |
| `label.input.skipcreditcheckinfailure` | skip credit check in the event of failure | Skip Credit Check In The Event Of Failure | administration/MapCreditBureauToLP.html |
| `label.search.query.matched.results.exceeds.max.length` | This query shows only the first 200 records. | This Query Shows Only The First 200 Records. | search/glresults.html |

## Hard-Coded Labels (Not In locale-en.json)

| Text | Lowercase Words | Template |
|---|---|---|
| Are you sure to delete the data | you, sure, to, delete, the, data | adhocquery/viewadhocquery.html |
| Please retain the value Entity/Person in the filename | retain, the, value, in, the, filename | organization/bulkimport/bulkimportclients.html |
| on | on | products/createloanproduct.html, products/viewloanproduct.html |
| on day | on, day | products/createloanproduct.html, products/viewloanproduct.html |

## Missing Translation Keys

These keys are used in a label but have no English value, so the raw key (all lowercase) is shown to the user.

| Key | Template |
|---|---|
| `label.repeatsevery` | deposits/fixed/add_new_fixed_deposit_charge.html, deposits/recurring/add_new_recurring_deposit_charge.html, savings/addnewsavingscharge.html |
| `label.input.voucherNumber` | loans/glimloanaccountactions.html, savings/gsim_account_actions.html |
| `label.input.paymentDescription` | loans/glimloanaccountactions.html, savings/gsim_account_actions.html |
