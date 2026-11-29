const e=`A callback scheduled at first runs after wait time units of silence. A second call arrives at second, with second greater than first and wait positive. List the times when callbacks run. If a deadline equals the second arrival, the old callback runs first.

**Examples**

\`\`\`text
first = 1
second = 3
wait = 3
Output = [6]
\`\`\`

\`\`\`text
first = 1
second = 4
wait = 3
Output = [4, 7]
\`\`\``,n=[{title:"Decide which pending callback fires",intuition:"A call inside the silence period cancels the earlier deadline and starts a fresh one.",hints:["If the old deadline has already occurred, can the new call cancel it?"],approach:"Compare the second arrival with the first pending deadline before replacing it.",code:`function solve(first, second, wait) {
    const firstDue = first + wait;
    if (firstDue <= second) return [firstDue, second + wait];
    return [second + wait];
}`,pythonCode:`def solve(first, second, wait):
    first_due = first + wait
    if first_due <= second:
        return [first_due, second + wait]
    return [second + wait]`,walkthrough:`Call at 1 with wait 3 gives deadline 4. A call at 3 arrives before 4 and cancels it.
Set the new deadline to 6. Return [6].`,pythonWalkthrough:`Call at 1 with wait 3 gives deadline 4. A call at 3 arrives before 4 and cancels it.
Set the new deadline to 6. Return [6].`,explanation:"A call can cancel a pending callback only while it is still pending.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION decide which pending callback fires
    Find when the first callback would run
    If it fires before or at the second arrival, keep that first firing
    Schedule the second call after its own silence period
    Return the firings in time order`,python:`FUNCTION decide which pending callback fires
    Find when the first callback would run
    If it fires before or at the second arrival, keep that first firing
    Schedule the second call after its own silence period
    Return the firings in time order`},example:`first = 1
second = 3
wait = 3
Output = [6]`}],t=[{args:[1,3,3],want:[6]},{args:[1,4,3],want:[4,7]},{args:[2,9,2],want:[4,11]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
