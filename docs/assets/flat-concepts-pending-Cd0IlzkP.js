const e=`A throttle is cooling down. Each call is [arrival time, argument]. Its argument may be null. held is a previously saved call or null if no call is waiting. arrivals lists newer calls before the boundary, in chronological order. Return the call that should run next, or null if none is waiting.

**Examples**

\`\`\`text
held = [0, 7]
arrivals = [[1, 0], [2, null]]
Output = [2, null]
\`\`\`

\`\`\`text
held = null
arrivals = []
Output = null
\`\`\``,l=[{title:"Keep only the latest call during a cooldown",intuition:"During a cooldown the newest waiting call replaces an older one. Saving the whole record retains its argument even when that argument is null.",hints:["What distinguishes an empty waiting slot from a call carrying a null argument?"],approach:"If a new call arrived, return the latest record. Otherwise return the record already held.",code:`function solve(held, arrivals) {
    return arrivals.length ? arrivals[arrivals.length - 1] : held;
}`,pythonCode:`def solve(held, arrivals):
    return arrivals[-1] if arrivals else held`,walkthrough:`1. The waiting record is [0, 7].
2. At time 1, [1, 0] takes its place.
3. At time 2, [2, null] replaces it. A record exists, so return [2, null].`,pythonWalkthrough:`1. The waiting record is [0, 7].
2. At time 1, [1, 0] takes its place.
3. At time 2, [2, null] replaces it. A record exists, so return [2, null].`,explanation:"A record keeps its arrival time and argument together. Only the outer null denotes the absence of a record.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION keep the latest waiting call
    When new calls have arrived, select the last complete call record.
    Otherwise keep the previously held record, which may be empty.
    Return that record.`,python:`FUNCTION keep the latest waiting call
    When new calls have arrived, select the last complete call record.
    Otherwise keep the previously held record, which may be empty.
    Return that record.`},example:`held = [0, 7]
arrivals = [[1, 0], [2, null]]
Output = [2, null]`}],t=[{args:[[0,7],[[1,0],[2,null]]],want:[2,null]},{args:[null,[]],want:null},{args:[[1,null],[]],want:[1,null]},{args:[null,[[1,!1]]],want:[1,!1]}],n={descriptionMarkdown:e,solutions:l,cases:t};export{t as cases,n as default,e as descriptionMarkdown,l as solutions};
