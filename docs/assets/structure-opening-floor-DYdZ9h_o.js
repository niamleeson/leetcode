const e=`At time now, an elevator stands at floor here. A request at floor dest opens at time opens. Moving one floor costs one unit of time. The elevator can wait. Return its earliest time to complete this request. All times and floors are nonnegative integers.

**Examples**

\`\`\`text
now = 2
here = 1
dest = 4
opens = 8
Output = 8
\`\`\`

\`\`\`text
now = 4
here = 8
dest = 2
opens = 3
Output = 10
\`\`\``,t=[{title:"Arrive at a floor after it opens",intuition:"Finishing the request requires both reaching the floor and waiting for its opening time.",hints:["What if the elevator arrives before the request exists?"],approach:"Add travel time to the current time, then take the later of arrival and opening.",explanation:"Remaining idle can absorb an early arrival but cannot improve a late one.",code:`function solve(now, here, dest, opens) {
    const arrival = now + Math.abs(dest - here);
    return Math.max(arrival, opens);
}`,pythonCode:`def solve(now, here, dest, opens):
    arrival = now + abs(dest - here)
    return max(arrival, opens)`,englishPseudocode:{javascript:`FUNCTION arrive at a floor after it opens
    Compute when travel between the floors would end.
    Return the later of arrival and the time the request opens.`,python:`FUNCTION arrive at a floor after it opens
    Compute when travel between the floors would end.
    Return the later of arrival and the time the request opens.`},walkthrough:`At time 2 travel from floor 1 to 4. The three-floor trip ends at time 5.
The request opens at 8, so wait through time 8. Return 8.`,pythonWalkthrough:`At time 2 travel from floor 1 to 4. The three-floor trip ends at time 5.
The request opens at 8, so wait through time 8. Return 8.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`now = 2
here = 1
dest = 4
opens = 8
Output = 8`}],n=[{args:[2,1,4,8],want:8},{args:[4,8,2,3],want:10},{args:[0,2,2,5],want:5}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
