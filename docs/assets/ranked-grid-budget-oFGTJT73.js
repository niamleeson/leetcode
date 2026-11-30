const e=`At the same BFS layer or an earlier one, a cell has been reached with best remaining eliminations; -1 means unseen. A new move starts with budget and enters a 0 or 1 cell. Return the new best budget, keeping the old value if the move cannot improve it.

**Examples**

~~~text
best = 0
budget = 3
cell = 1
Output = 2
~~~

~~~text
best = 2
budget = 2
cell = 1
Output = 2
~~~`,t=[{args:[0,3,1],want:2},{args:[2,2,1],want:2},{args:[-1,0,1],want:-1},{args:[-1,0,0],want:0}],n=[{title:"Decide whether to revisit a cell with more obstacle budget",intuition:"Arrivals at no greater distance with at least as much budget can do everything a weaker arrival could do.",approach:`Spend one elimination only for an obstacle
Compare what remains with the strongest earlier arrival
Keep the greater remaining budget`,hints:["When does a second visit to the exact same coordinates matter?"],code:`function solve(best, budget, cell) {
    const left = budget - cell;
    return Math.max(best, left);
}`,pythonCode:`def solve(best, budget, cell):
    left = budget - cell
    return max(best, left)`,englishPseudocode:{javascript:`FUNCTION decide whether to revisit a cell with more obstacle budget
    Spend one elimination only for an obstacle
    Compare what remains with the strongest earlier arrival
    Keep the greater remaining budget`,python:`FUNCTION decide whether to revisit a cell with more obstacle budget
    Spend one elimination only for an obstacle
    Compare what remains with the strongest earlier arrival
    Keep the greater remaining budget`},walkthrough:"An earlier arrival has zero eliminations left. The new route brings three and spends one on this obstacle. Two remain, so this arrival can explore continuations that the earlier one could not.",pythonWalkthrough:"An earlier arrival has zero eliminations left. The new route brings three and spends one on this obstacle. Two remain, so this arrival can explore continuations that the earlier one could not.",explanation:"Arrivals at no greater distance with at least as much budget can do everything a weaker arrival could do. An earlier arrival has zero eliminations left. The new route brings three and spends one on this obstacle. Two remain, so this arrival can explore continuations that the earlier one could not.",example:`best = 0
budget = 3
cell = 1
Output = 2`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
