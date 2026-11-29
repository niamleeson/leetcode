const e=`A search starts at vertex start and records parent[v] when it first reaches v. The root and unreachable vertices have parent −1. The reachable links form a tree. Return the route from start to goal, or [] if unreachable.

**Examples**

\`\`\`text
parent = [-1, 0, 0, 1, -1]
start = 0
goal = 3
Output = [0, 1, 3]
\`\`\`

\`\`\`text
parent = [-1, -1]
start = 0
goal = 1
Output = []
\`\`\``,t=[{title:"Recover the trip from discovery parents",intuition:"A discovery parent is the previous stop on the route that first reached a vertex.",approach:"Follow discovery parents only until the start or a missing marker.",hints:["Why must the reconstructed route be reversed?"],code:`function solve(parent, start, goal) {
    const back = [];
    let v = goal;
    while (v !== -1) {
        back.push(v);
        if (v === start) return back.reverse();
        v = parent[v];
    }
    return [];
}`,pythonCode:`def solve(parent, start, goal):
    back = []
    v = goal
    while v != -1:
        back.append(v)
        if v == start:
            return back[::-1]
        v = parent[v]
    return []`,englishPseudocode:{javascript:`FUNCTION recover the trip from discovery parents
    Trace from the goal toward its discovery parents
        Record each vertex visited
        On reaching the start, reverse and return the recorded route
    If the chain ends first, report no route`,python:`FUNCTION recover the trip from discovery parents
    Trace from the goal toward its discovery parents
        Record each vertex visited
        On reaching the start, reverse and return the recorded route
    If the chain ends first, report no route`},walkthrough:"For parents [−1, 0, 0, 1, −1], trace goal 3 through 1 to start 0. Reverse [3, 1, 0] and return [0, 1, 3].",pythonWalkthrough:"For parents [−1, 0, 0, 1, −1], trace goal 3 through 1 to start 0. Reverse [3, 1, 0] and return [0, 1, 3].",explanation:"Each parent step undoes one edge of the discovered route.",timeComplexity:"O(L)",spaceComplexity:"O(L)",variables:{L:"number of parent links inspected plus the goal"},example:`parent = [-1, 0, 0, 1, -1]
start = 0
goal = 3
Output = [0, 1, 3]`}],r=[{args:[[-1,0,0,1,-1],0,3],want:[0,1,3]},{args:[[-1,-1],0,1],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
