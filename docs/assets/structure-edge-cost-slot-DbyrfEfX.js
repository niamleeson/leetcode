const e=`The deque of a 0–1 shortest-path search holds pending vertex labels. A newly improved neighbor v is reached along an edge with cost zero or one. Return the deque after inserting v at the front for a free move or the back for a paid move. Use tiny lists and return a fresh result.

**Examples**

\`\`\`text
pending = [5, 6]
v = 9
cost = 0
Output = [9, 5, 6]
\`\`\`

\`\`\`text
pending = [5, 6]
v = 9
cost = 1
Output = [5, 6, 9]
\`\`\``,t=[{title:"Place a free move ahead of a paid move",intuition:"A free move stays at the current distance. A paid move belongs with the next distance.",hints:["Which end should the algorithm visit next?"],approach:"Put the free neighbor first or the paid neighbor last.",explanation:"A full 0–1 BFS can insert at either end in constant time with a proper deque. This exercise copies its small input to show the resulting order.",code:`function solve(pending, v, cost) {
    if (cost === 0) return [v, ...pending];
    return [...pending, v];
}`,pythonCode:`def solve(pending, v, cost):
    if cost == 0:
        return [v, *pending]
    return [*pending, v]`,englishPseudocode:{javascript:`FUNCTION place a free move ahead of a paid move
    If reaching the neighbor costs nothing:
        Put it ahead of the waiting vertices and return the new order.
    Otherwise put it behind the waiting vertices and return the new order.`,python:`FUNCTION place a free move ahead of a paid move
    If reaching the neighbor costs nothing:
        Put it ahead of the waiting vertices and return the new order.
    Otherwise put it behind the waiting vertices and return the new order.`},walkthrough:`The pending order is [5, 6].
The improved path to 9 costs no extra step. Put 9 first.
Return [9, 5, 6].`,pythonWalkthrough:`The pending order is [5, 6].
The improved path to 9 costs no extra step. Put 9 first.
Return [9, 5, 6].`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of pending vertices."},example:`pending = [5, 6]
v = 9
cost = 0
Output = [9, 5, 6]`}],n=[{args:[[5,6],9,0],want:[9,5,6]},{args:[[5,6],9,1],want:[5,6,9]},{args:[[],2,1],want:[2]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
