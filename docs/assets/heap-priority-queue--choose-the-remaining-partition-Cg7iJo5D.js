const e=`An array range has been partitioned into smaller values, values equal to a pivot, then larger values. The equal run occupies inclusive indices first through last. Given the desired sorted index target, return "left", "equal", or "right" for the only region that can contain it.

**Examples**

\`\`\`text
first = 2
last = 3
target = 2
Output = "equal"
\`\`\`

\`\`\`text
first = 2
last = 3
target = 0
Output = "left"
\`\`\``,t=[{title:"Choose the remaining partition",intuition:"Partitioning fixes the rank interval occupied by every copy of the pivot even though each outer region may still be unsorted.",approach:"Compare the target with the two endpoints of the equal run.",hints:["Do the smaller values need to be internally sorted to know where the pivot’s ranks are?"],code:`function solve(first, last, target) {
    if (target < first) return "left";
    if (target > last) return "right";
    return "equal";
}`,pythonCode:`def solve(first, last, target):
    if target < first:
        return "left"
    if target > last:
        return "right"
    return "equal"`,englishPseudocode:{javascript:`FUNCTION choose the remaining partition
    If the target falls before the equal run, keep only the smaller region
    If it falls after the equal run, keep only the larger region
    Otherwise the pivot already supplies the answer`,python:`FUNCTION choose the remaining partition
    If the target falls before the equal run, keep only the smaller region
    If it falls after the equal run, keep only the larger region
    Otherwise the pivot already supplies the answer`},walkthrough:`1. The regions are [2,1], [4,4], [7]. Equal values occupy indices 2 and 3.
2. The third-largest value from five entries is at ascending index 2, exactly the first equal index.
3. Return "equal".`,pythonWalkthrough:`1. The regions are [2,1], [4,4], [7]. Equal values occupy indices 2 and 3.
2. The third-largest value from five entries is at ascending index 2, exactly the first equal index.
3. Return "equal".`,explanation:"The three-way split from Sort Colors groups relative to a pivot here. Repeat on only the chosen outer region when the rank misses the equal run.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 2
last = 3
target = 2
Output = "equal"`}],n=[{args:[2,3,2],want:"equal"},{args:[2,3,0],want:"left"},{args:[2,3,4],want:"right"}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
