const e=`Choose increasing numbers from 1 through n. There are slots positive places still unfilled, and the next number must be at least start. Return the greatest feasible next number or −1 when no choice leaves enough later numbers.

**Examples**

\`\`\`text
n = 5
start = 1
slots = 3
Output = 3
\`\`\`

\`\`\`text
n = 5
start = 4
slots = 3
Output = -1
\`\`\`

\`\`\`text
n = 5
start = 2
slots = 1
Output = 5
\`\`\``,t=[{title:"Leave room for the unfinished slots",intuition:"The largest legal starting choice has exactly enough larger values left to fill the remaining places.",approach:"Count backward from the final available value, reserving one larger value for every later slot. Compare that boundary with the allowed start.",hints:["How many values strictly greater than the next choice are needed?"],code:`function solve(n, start, slots) {
    const latest = n - slots + 1;
    if (latest < start) {
        return -1;
    }
    return latest;
}`,pythonCode:`def solve(n, start, slots):
    latest = n - slots + 1
    if latest < start:
        return -1
    return latest`,englishPseudocode:{javascript:`FUNCTION leave room for the unfinished slots
    Reserve one later number for every slot after the next one
    Find the latest number that leaves that reserve
    If it is before the allowed start, return minus one
    Otherwise return that latest choice`,python:`FUNCTION leave room for the unfinished slots
    Reserve one later number for every slot after the next one
    Find the latest number that leaves that reserve
    If it is before the allowed start, return minus one
    Otherwise return that latest choice`},walkthrough:`With n=5 and three places open, reserve room for two later values.
Choosing 3 leaves 4 and 5. Choosing 4 would leave only 5.
The allowed start is 1, so return 3.`,pythonWalkthrough:`With n=5 and three places open, reserve room for two later values.
Choosing 3 leaves 4 and 5. Choosing 4 would leave only 5.
The allowed start is 1, so return 3.`,explanation:"The latest value is an inclusive limit in a JavaScript loop. A Python range that visits it must stop one position later.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 5
start = 1
slots = 3
Output = 3`}],n=[{args:[5,1,3],want:3},{args:[5,4,3],want:-1},{args:[5,2,1],want:5}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
