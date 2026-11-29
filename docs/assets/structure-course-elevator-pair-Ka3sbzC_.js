const t=`Start at floor start at time zero. Handle the stops in the given order. For each [left,right,opens], visiting either listed floor at or after opens completes that stop. Travel between floors takes their absolute difference in time; waiting is allowed. Return the earliest time all stops can be completed.

**Examples**

\`\`\`text
start = 0
stops = [[1, 5, 0], [5, 8, 3]]
Output = 5
\`\`\`

\`\`\`text
start = 4
stops = []
Output = 0
\`\`\``,e=[{title:"Finish a sequence of two-door stops",intuition:"Two different ending floors can both be worth keeping: a later arrival now may be closer to the next request.",hints:["Why must you calculate both new times before overwriting the previous times?"],approach:"For each door retain the earliest possible arrival there after all preceding stops.",explanation:"A later time at the same floor can always be reproduced by waiting, so the earliest time at each endpoint contains everything the next stop needs.",code:`function solve(start, stops) {
    let left = start, right = start, a = 0, b = 0;
    for (const [x, y, opens] of stops) {
        const at = dest => Math.max(opens, Math.min(a + Math.abs(left - dest), b + Math.abs(right - dest)));
        const nextA = at(x), nextB = at(y);
        left = x;
        right = y;
        a = nextA;
        b = nextB;
    }
    return Math.min(a, b);
}`,pythonCode:`def solve(start, stops):
    left, right, a, b = start, start, 0, 0
    for x, y, opens in stops:
        def at(dest):
            return max(opens, min(a + abs(left - dest), b + abs(right - dest)))
        next_a, next_b = at(x), at(y)
        left, right, a, b = x, y, next_a, next_b
    return min(a, b)`,englishPseudocode:{javascript:`FUNCTION finish a sequence of two-door stops
    Start with both possible endpoints at the starting floor and time zero
    For each stop:
        For each offered endpoint, compare arrival from both previous endpoints
        Delay the better arrival until opening if needed
        Keep both new times together for the next stop
    Return the earlier final time`,python:`FUNCTION finish a sequence of two-door stops
    Start with both possible endpoints at the starting floor and time zero
    For each stop:
        For each offered endpoint, compare arrival from both previous endpoints
        Delay the better arrival until opening if needed
        Keep both new times together for the next stop
    Return the earlier final time`},walkthrough:"From floor 0, doors 1 and 5 opening at time 0 can be reached at times 1 and 5. The next stop offers floors 5 and 8 and opens at 3. Floor 5 is reached at min(1+4,5+0)=5. Floor 8 is reached at min(1+7,5+3)=8. Return 5.",pythonWalkthrough:"From floor 0, doors 1 and 5 opening at time 0 can be reached at times 1 and 5. The next stop offers floors 5 and 8 and opens at 3. Floor 5 is reached at min(1+4,5+0)=5. Floor 8 is reached at min(1+7,5+3)=8. Return 5.",timeComplexity:"O(S + 1)",spaceComplexity:"O(1)",variables:{S:"number of ordered stops"},example:`start = 0
stops = [[1, 5, 0], [5, 8, 3]]
Output = 5`}],n=[{args:[0,[[1,5,0],[5,8,3]]],want:5},{args:[4,[]],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
