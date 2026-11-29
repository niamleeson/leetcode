const e=`Four shelves have counts a, b, c, d. Your summary stores [a+b, c+d, a+b+c+d]. Changing one shelf by delta affects that shelf’s pair and the root. Given the three summaries, a shelf index from 0 to 3, and delta, return the updated summaries. The new shelf count stays nonnegative.

**Examples**

\`\`\`text
totals = [8, 6, 14]
shelf = 2
delta = 3
Output = [8, 9, 17]
\`\`\`

\`\`\`text
totals = [5, 4, 9]
shelf = 1
delta = -2
Output = [3, 4, 7]
\`\`\``,t=[{title:"Repair one path in a four-shelf tree",intuition:"Only summaries containing the changed shelf can change.",hints:["Which pair contains shelf 2?"],approach:"Find the shelf’s pair, apply the change to that pair and to the root, and preserve the other pair.",explanation:"An update travels along one chain of containing ranges. Four shelves keep that chain small enough to see in full.",code:`function solve(totals, shelf, delta) {
    const result = totals.slice();
    const pair = Math.floor(shelf / 2);
    result[pair] += delta;
    result[2] += delta;
    return result;
}`,pythonCode:`def solve(totals, shelf, delta):
    result = totals.copy()
    pair = shelf // 2
    result[pair] += delta
    result[2] += delta
    return result`,englishPseudocode:{javascript:`FUNCTION repair one path in a four-shelf tree
    Copy the three summaries.
    Locate the pair that owns the changed shelf.
    Apply the change to that pair and to the root.
    Return the repaired summaries.`,python:`FUNCTION repair one path in a four-shelf tree
    Copy the three summaries.
    Locate the pair that owns the changed shelf.
    Apply the change to that pair and to the root.
    Return the repaired summaries.`},walkthrough:`The pairs initially hold 8 and 6, with total 14.
Shelf 2 belongs to the right pair. Add 3 to 6 to get 9.
The root gains the same 3, becoming 17. Return [8, 9, 17].`,pythonWalkthrough:`The pairs initially hold 8 and 6, with total 14.
Shelf 2 belongs to the right pair. Add 3 to 6 to get 9.
The root gains the same 3, becoming 17. Return [8, 9, 17].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`totals = [8, 6, 14]
shelf = 2
delta = 3
Output = [8, 9, 17]`}],n=[{args:[[8,6,14],2,3],want:[8,9,17]},{args:[[5,4,9],1,-2],want:[3,4,7]},{args:[[3,5,8],0,0],want:[3,5,8]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
