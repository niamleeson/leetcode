const e=`Given an undirected adjacency list for vertices numbered from zero and a valid start, return how many vertices can be reached from start, including itself.

**Examples**

\`\`\`text
adj = [[1], [0, 2], [1], []]
start = 0
Output = 3
\`\`\`

\`\`\`text
adj = [[], []]
start = 1
Output = 1
\`\`\``,n=[{title:"Visit one connected component",intuition:"Expanding every newly discovered vertex reaches precisely the component containing the start.",approach:"Use a stack of work. Mark a vertex when adding it so a cycle cannot schedule it twice.",hints:["When should a newly discovered neighbor become seen?"],code:`function solve(adj, start) {
    const seen = new Set([start]);
    const stack = [start];
    while (stack.length) {
        const u = stack.pop();
        for (const v of adj[u]) {
            if (seen.has(v)) continue;
            seen.add(v);
            stack.push(v);
        }
    }
    return seen.size;
}`,pythonCode:`def solve(adj, start):
    seen = {start}
    stack = [start]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return len(seen)`,englishPseudocode:{javascript:`FUNCTION visit one connected component
    Mark the starting vertex and put it on a stack
    While work remains:
        Remove a vertex and inspect each neighbor
        Mark and schedule every neighbor that is still unseen
    Return the number marked`,python:`FUNCTION visit one connected component
    Mark the starting vertex and put it on a stack
    While work remains:
        Remove a vertex and inspect each neighbor
        Mark and schedule every neighbor that is still unseen
    Return the number marked`},walkthrough:`Adjacency [[1],[0,2],[1],[]], start 0.
Visit 0 and add 1.
From 1 skip 0 and add 2.
From 2 skip 1.
Three vertices were reached.`,pythonWalkthrough:`Adjacency [[1],[0,2],[1],[]], start 0.
Visit 0 and add 1.
From 1 skip 0 and add 2.
From 2 skip 1.
Three vertices were reached.`,explanation:"A land cell has up to four neighboring land cells. Replacing the neighbor list with those cells gives a flood fill.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of reached vertices",E:"number of edges in the reached component"},example:`adj = [[1], [0, 2], [1], []]
start = 0
Output = 3`}],t=[{args:[[[1],[0,2],[1],[]],0],want:3},{args:[[[],[]],1],want:1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
