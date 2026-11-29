const n=`Known costs use at most the old flight limit and null for unreachable cities. For flights [from,to,price], return cheapest costs allowing at most one additional flight.

**Examples**

\`\`\`text
old = [0, null, null]
flights = [[0, 1, 3], [1, 2, 2], [0, 2, 9]]
Output = [0, 3, 9]
\`\`\`

\`\`\`text
old = [0, 3, 9]
flights = [[1, 2, 2]]
Output = [0, 3, 5]
\`\`\``,t=[{title:"Allow one more flight",intuition:"Every route newly allowed in this round consists of an old route followed by one flight.",approach:"Copy the old costs and use only old departure costs while updating the copy.",hints:["Which array contains the costs before this round began?"],code:`function solve(old, flights) {
    const next = [...old];
    for (const [a, b, price] of flights) {
        if (old[a] === null) continue;
        const candidate = old[a] + price;
        if (next[b] === null || candidate < next[b]) next[b] = candidate;
    }
    return next;
}`,pythonCode:`def solve(old, flights):
    following = old.copy()
    for a, b, price in flights:
        if old[a] is None:
            continue
        candidate = old[a] + price
        if following[b] is None or candidate < following[b]:
            following[b] = candidate
    return following`,englishPseudocode:{javascript:`FUNCTION allow one more flight
    Keep every route already permitted
    For each flight:
        Skip departure cities unreachable in the old round
        Extend the old departure cost by this flight’s price
        Improve the destination’s new cost when possible
    Return all new costs`,python:`FUNCTION allow one more flight
    Keep every route already permitted
    For each flight:
        Skip departure cities unreachable in the old round
        Extend the old departure cost by this flight’s price
        Improve the destination’s new cost when possible
    Return all new costs`},walkthrough:`Old [0,null,null], flights [[0,1,3],[1,2,2],[0,2,9]].
The first flight gives city 1 cost 3.
The second cannot leave city 1 this round because its old cost is missing.
The last gives city 2 cost 9.
Return [0,3,9].`,pythonWalkthrough:`Old [0,null,null], flights [[0,1,3],[1,2,2],[0,2,9]].
The first flight gives city 1 cost 3.
The second cannot leave city 1 this round because its old cost is missing.
The last gives city 2 cost 9.
Return [0,3,9].`,explanation:"Reading a cost updated earlier in this same round would accidentally permit two additional flights.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of cities",E:"number of flights"},example:`old = [0, null, null]
flights = [[0, 1, 3], [1, 2, 2], [0, 2, 9]]
Output = [0, 3, 9]`}],e=[{args:[[0,null,null],[[0,1,3],[1,2,2],[0,2,9]]],want:[0,3,9]},{args:[[0,3,9],[[1,2,2]]],want:[0,3,5]}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
