const e=`Both client and driver records exist. Given their ban flags and a trip status of completed, cancelled_by_client or cancelled_by_driver, return [eligible trips, eligible cancellations] for this row.

**Examples**

~~~text
clientBanned = false
driverBanned = true
status = "cancelled_by_client"
Output = [0, 0]
~~~

~~~text
clientBanned = false
driverBanned = false
status = "cancelled_by_driver"
Output = [1, 1]
~~~`,t=[{args:[!1,!0,"cancelled_by_client"],want:[0,0]},{args:[!1,!1,"cancelled_by_driver"],want:[1,1]},{args:[!1,!1,"completed"],want:[1,0]}],n=[{title:"Decide what one trip contributes to the daily rate",intuition:"The same eligibility rule applies to numerator and denominator. A cancelled trip with a banned participant counts in neither.",approach:`If either participant is banned, contribute zero to both totals
Otherwise count one eligible trip
Count one cancellation only when this eligible trip was cancelled`,hints:["When should the trip be discarded before reading its status?"],code:`function solve(clientBanned, driverBanned, status) {
    if (clientBanned || driverBanned) return [0, 0];
    return [1, status === 'completed' ? 0 : 1];
}`,pythonCode:`def solve(clientBanned, driverBanned, status):
    if clientBanned or driverBanned:
        return [0, 0]
    return [1, int(status != 'completed')]`,englishPseudocode:{javascript:`FUNCTION decide what one trip contributes to the daily rate
    If either participant is banned, contribute zero to both totals
    Otherwise count one eligible trip
    Count one cancellation only when this eligible trip was cancelled`,python:`FUNCTION decide what one trip contributes to the daily rate
    If either participant is banned, contribute zero to both totals
    Otherwise count one eligible trip
    Count one cancellation only when this eligible trip was cancelled`},walkthrough:"The client is allowed, but the driver is banned. The row is ineligible, so its cancellation adds neither a trip nor a cancellation to that day's rate.",pythonWalkthrough:"The client is allowed, but the driver is banned. The row is ineligible, so its cancellation adds neither a trip nor a cancellation to that day's rate.",explanation:"The same eligibility rule applies to numerator and denominator. A cancelled trip with a banned participant counts in neither. The client is allowed, but the driver is banned. The row is ineligible, so its cancellation adds neither a trip nor a cancellation to that day's rate.",example:`clientBanned = false
driverBanned = true
status = "cancelled_by_client"
Output = [0, 0]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],i={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
