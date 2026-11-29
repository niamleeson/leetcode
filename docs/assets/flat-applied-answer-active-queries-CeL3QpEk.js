const e=`Closed integer intervals and query points are supplied in arbitrary order. For each query return the length of the shortest covering interval or −1. Each interval includes both endpoints.

**Examples**

\`\`\`text
intervals = [[1, 4], [2, 2]]
queries = [4, 2, 8]
Output = [4, 1, -1]
\`\`\`

\`\`\`text
intervals = []
queries = [0]
Output = [-1]
\`\`\``,t=[{title:"Answer a row of interval queries",intuition:"A query can use only intervals that have started and have yet to expire.",approach:"Order intervals by start and queries by position, keeping each query’s return address. For every query from left to right: Admit every interval that has started. Discard intervals that ended before this point. Scan the remaining lengths and save the shortest at the original query position. Return the answers in their original order.",hints:["A query can use only intervals that have started and have yet to expire."],code:`function solve(intervals, queries) {
    const ordered = [...intervals].sort((a, b) => a[0] - b[0]);
    const points = queries.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]);
    const answers = Array(queries.length).fill(-1);
    let active = [];
    let next = 0;
    for (const [x, i] of points) {
        while (next < ordered.length && ordered[next][0] <= x) active.push(ordered[next++]);
        active = active.filter(([, end]) => end >= x);
        for (const [start, end] of active) {
            const length = end - start + 1;
            if (answers[i] === -1 || length < answers[i]) answers[i] = length;
        }
    }
    return answers;
}`,pythonCode:`def solve(intervals, queries):
    ordered = sorted(intervals)
    answers = [-1] * len(queries)
    active = []
    next_row = 0
    for i in sorted(range(len(queries)), key=queries.__getitem__):
        x = queries[i]
        while next_row < len(ordered) and ordered[next_row][0] <= x:
            active.append(ordered[next_row])
            next_row += 1
        active = [(a, b) for a, b in active if b >= x]
        answers[i] = min((b - a + 1 for a, b in active), default=-1)
    return answers`,englishPseudocode:{javascript:`FUNCTION Answer a row of interval queries
    Order intervals by start and queries by position, keeping each query’s return address.
    For every query from left to right:
        Admit every interval that has started.
        Discard intervals that ended before this point.
        Scan the remaining lengths and save the shortest at the original query position.
    Return the answers in their original order.`,python:`FUNCTION Answer a row of interval queries
    Order intervals by start and queries by position, keeping each query’s return address.
    For every query from left to right:
        Admit every interval that has started.
        Discard intervals that ended before this point.
        Scan the remaining lengths and save the shortest at the original query position.
    Return the answers in their original order.`},walkthrough:`1. Handle query 2 first. Admit [1,4] and [2,2]. The shortest length is 1, saved at slot 1.
2. At query 4 discard [2,2]. The remaining length is 4, saved at slot 0.
3. At query 8 no interval is live. Return [4,1,-1].`,pythonWalkthrough:`1. Handle query 2 first. Admit [1,4] and [2,2]. The shortest length is 1, saved at slot 1.
2. At query 4 discard [2,2]. The remaining length is 4, saved at slot 0.
3. At query 8 no interval is live. Return [4,1,-1].`,explanation:"The scan enumerates exactly the live intervals at the current point. Removing an expired interval is permanent because later points never move backward.",timeComplexity:"O(N log N + Q log Q + NQ)",spaceComplexity:"O(N + Q)",variables:{N:"number of intervals",Q:"number of queries"},example:`intervals = [[1, 4], [2, 2]]
queries = [4, 2, 8]
Output = [4, 1, -1]`}],n=[{args:[[[1,4],[2,2]],[4,2,8]],want:[4,1,-1]},{args:[[],[0]],want:[-1]},{args:[[],[2]],want:[-1]},{args:[[],[4,1,1]],want:[-1,-1,-1]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
