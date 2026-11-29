const e=`Given current bits a and b and the required first bit goal, repair a, leaving b available for later. You can raise one bit or clear a pair 11 to 00. Return [fewest moves to repair a, new b]. If a already matches goal, do nothing.

**Examples**

\`\`\`text
a = 1
b = 0
goal = 0
Output = [2, 0]
\`\`\`

\`\`\`text
a = 0
b = 1
goal = 1
Output = [1, 1]
\`\`\``,t=[{title:"Repair the first bit of a two-bit window",intuition:"An already-correct first bit needs no work. A required increase stands alone. A required decrease must use the pair rule.",hints:["Which mismatch can you fix without touching the neighbor?"],approach:"Handle a match or a single-bit increase first. For a decrease, prepare the neighbor if necessary before clearing the pair.",explanation:"Finishing the earliest mismatch exposes a new neighbor state for the next window.",code:`function solve(a, b, goal) {
    if (a === goal) return [0, b];
    if (a === 0) return [1, b];
    if (b === 1) return [1, 0];
    return [2, 0];
}`,pythonCode:`def solve(a, b, goal):
    if a == goal:
        return [0, b]
    if a == 0:
        return [1, b]
    if b == 1:
        return [1, 0]
    return [2, 0]`,englishPseudocode:{javascript:`FUNCTION repair the first bit of a two-bit window
    If the first bit matches, keep the neighbor and spend no moves.
    If the first bit must rise, raise it and keep the neighbor.
    If the first bit must fall:
        Count a preparation move only when the neighbor is zero.
        Clear the pair and report the neighbor as zero.`,python:`FUNCTION repair the first bit of a two-bit window
    If the first bit matches, keep the neighbor and spend no moves.
    If the first bit must rise, raise it and keep the neighbor.
    If the first bit must fall:
        Count a preparation move only when the neighbor is zero.
        Clear the pair and report the neighbor as zero.`},walkthrough:`The bits are 10 and the first must be 0.
Raise the neighbor to form 11. Clear the pair to form 00.
The first bit is repaired in two moves and the neighbor is now 0. Return [2, 0].`,pythonWalkthrough:`The bits are 10 and the first must be 0.
Raise the neighbor to form 11. Clear the pair to form 00.
The first bit is repaired in two moves and the neighbor is now 0. Return [2, 0].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 1
b = 0
goal = 0
Output = [2, 0]`}],n=[{args:[1,0,0],want:[2,0]},{args:[0,1,1],want:[1,1]},{args:[1,1,1],want:[0,1]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
