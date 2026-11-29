const e="For each number you are given its distinct prime factors. Scan numbers by index and factors in supplied order. For each repeated prime, emit [first owner index, current index]. Include one edge for each repeated prime.\n\n**Examples**\n\n```text\nfactorLists = [[2], [2, 3], [3], [5]]\nOutput = [[0, 1], [1, 2]]\n```\n\n```text\nfactorLists = [[], [2], [3]]\nOutput = []\n```",n=[{title:"Connect numbers through shared primes",intuition:"Connecting every owner of one prime to its first owner connects the whole group without checking every pair.",approach:"Keep a map from each prime to its first index. Each later use produces an edge to that index.",hints:["Why is one representative owner enough for a prime shared by ten numbers?"],code:`function solve(factorLists) {
    const owner = new Map();
    const edges = [];
    for (let i = 0; i < factorLists.length; i++) {
        for (const p of factorLists[i]) {
            if (owner.has(p)) edges.push([owner.get(p), i]);
            else owner.set(p, i);
        }
    }
    return edges;
}`,pythonCode:`def solve(factorLists):
    owner = {}
    edges = []
    for i, factors in enumerate(factorLists):
        for p in factors:
            if p in owner:
                edges.append([owner[p], i])
            else:
                owner[p] = i
    return edges`,englishPseudocode:{javascript:`FUNCTION connect numbers through shared primes
    Inspect each number and each of its distinct primes
        If the prime already has an owner, record a connection to that index
        Otherwise save the current index as its first owner
    Return the edges in discovery order`,python:`FUNCTION connect numbers through shared primes
    Inspect each number and each of its distinct primes
        If the prime already has an owner, record a connection to that index
        Otherwise save the current index as its first owner
    Return the edges in discovery order`},walkthrough:`Factor lists [[2],[2,3],[3],[5]].
Index 0 owns 2.
Index 1 links to 0 via 2 and owns 3.
Index 2 links to 1 via 3.
Index 3 owns 5.
Return [[0,1],[1,2]].`,pythonWalkthrough:`Factor lists [[2],[2,3],[3],[5]].
Index 0 owns 2.
Index 1 links to 0 via 2 and owns 3.
Index 2 links to 1 via 3.
Index 3 owns 5.
Return [[0,1],[1,2]].`,explanation:"Union these index pairs and test whether all indices have the same representative. A one has no prime factors, so it cannot connect to another index. A singleton is already connected.",timeComplexity:"O(N + F)",spaceComplexity:"O(F)",variables:{N:"number of factor lists",F:"total number of factor entries"},example:`factorLists = [[2], [2, 3], [3], [5]]
Output = [[0, 1], [1, 2]]`}],t=[{args:[[[2],[2,3],[3],[5]]],want:[[0,1],[1,2]]},{args:[[[],[2],[3]]],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
