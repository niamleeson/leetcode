const e=`Given two lists of stop names, return one longest list of stops that occur in the same order on both routes. Stops in the answer may have gaps on either route.

routeA and routeB are lists of stop names. On equal-length choices skip from the first route first.

**Examples**

\`\`\`text
routeA = ["A", "B", "C"]
routeB = ["B", "C"]
Output = ["B", "C"]
\`\`\`

\`\`\`text
routeA = ["A", "B"]
routeB = ["B", "A"]
Output = ["B"]
\`\`\`

\`\`\`text
routeA = []
routeB = ["A"]
Output = []
\`\`\``,t=[{title:"Two delivery routes",intuition:"Store the maximum number of shared stops for every pair of remaining routes. Matching current stops extend a common route; at a mismatch an optimal route can skip one of them.",approach:"Build common-prefix answers and follow matching stops backward.",hints:["At a mismatch one route can move ahead without recording a stop."],code:`function solve(routeA, routeB) {
    const m = routeA.length, n = routeB.length;
    const best = Array.from({length: m + 1}, () => Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            if (routeA[i] === routeB[j]) best[i][j] = 1 + best[i + 1][j + 1];
            else best[i][j] = Math.max(best[i + 1][j], best[i][j + 1]);
        }
    }
    const shared = [];
    let i = 0, j = 0;
    while (i < m && j < n) {
        if (routeA[i] === routeB[j]) {
            shared.push(routeA[i]);
            i++;
            j++;
        } else if (best[i + 1][j] >= best[i][j + 1]) {
            i++;
        } else {
            j++;
        }
    }
    return shared;
}`,pythonCode:`def solve(routeA, routeB):
    m, n = len(routeA), len(routeB)
    best = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if routeA[i] == routeB[j]:
                best[i][j] = 1 + best[i + 1][j + 1]
            else:
                best[i][j] = max(best[i + 1][j], best[i][j + 1])
    shared = []
    i = j = 0
    while i < m and j < n:
        if routeA[i] == routeB[j]:
            shared.append(routeA[i])
            i += 1
            j += 1
        elif best[i + 1][j] >= best[i][j + 1]:
            i += 1
        else:
            j += 1
    return shared`,englishPseudocode:{javascript:`FUNCTION two delivery routes
    Set the answer with either route exhausted to zero
    Work backward through the first route:
        Work backward through the second:
            If the current stops match, count the stop and use the answer after both
            Otherwise store the better answer after skipping one of the stops
    Starting at the beginning of both routes:
        For equal stops, record the stop and advance both
        Otherwise skip the stop preserving the greater length, preferring to skip from the first route on ties
    Return the shared stops in order`,python:`FUNCTION two delivery routes
    Set the answer with either route exhausted to zero
    Work backward through the first route:
        Work backward through the second:
            If the current stops match, count the stop and use the answer after both
            Otherwise store the better answer after skipping one of the stops
    Starting at the beginning of both routes:
        For equal stops, record the stop and advance both
        Otherwise skip the stop preserving the greater length, preferring to skip from the first route on ties
    Return the shared stops in order`},walkthrough:`Routes ["A","B","C"] and ["B","C"].
The exhausted row is [0,0,0].
Row C gives [1,1,0], matching C at the second stop.
Row B gives [2,1,0], matching B then C.
Row A gives [2,1,0] by skipping A.
Follow the choices: skip A, match B, match C.
Return ["B","C"].`,pythonWalkthrough:`Routes ["A","B","C"] and ["B","C"].
The exhausted row is [0,0,0].
Row C gives [1,1,0], matching C at the second stop.
Row B gives [2,1,0], matching B then C.
Row A gives [2,1,0] by skipping A.
Follow the choices: skip A, match B, match C.
Return ["B","C"].`,explanation:"Matching stops may be far apart in their original routes, so recovery must preserve their relative order.",timeComplexity:"O((M + 1) × (N + 1))",spaceComplexity:"O((M + 1) × (N + 1))",variables:{M:"number of stops on the first route",N:"number on the second route"},example:`routeA = ["A", "B", "C"]
routeB = ["B", "C"]
Output = ["B", "C"]`}],n=[{args:[["A","B","C"],["B","C"]],want:["B","C"]},{args:[["A","B"],["B","A"]],want:["B"]},{args:[[],["A"]],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
