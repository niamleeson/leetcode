const t=`A combined left partition must hold half items. The first list has a items and the second has b. Given proposed cut x in the first list, return whether both lists can supply their assigned counts. All inputs are nonnegative integers.

**Examples**

\`\`\`text
a = 2
b = 8
half = 5
x = 0
Output = true
\`\`\`

\`\`\`text
a = 8
b = 2
half = 5
x = 0
Output = false
\`\`\``,e=[{title:"Find cuts that fit both lists",intuition:"The second cut is forced by the first. Both counts must stay inside their own lists.",approach:"Compute the count owed by the second list and check both capacities.",hints:["How many entries must the second list supply if the first supplies none?"],code:`function solve(a, b, half, x) {
    const y = half - x;
    return x <= a && y >= 0 && y <= b;
}`,pythonCode:`def solve(a, b, half, x):
    y = half - x
    return x <= a and 0 <= y <= b`,englishPseudocode:{javascript:`FUNCTION find cuts that fit both lists
    Subtract the chosen first count from the total seats on the left
    Check that the first list can supply its count
    Check that the remaining count is nonnegative and fits in the second list
    Return whether both cuts exist`,python:`FUNCTION find cuts that fit both lists
    Subtract the chosen first count from the total seats on the left
    Check that the first list can supply its count
    Check that the remaining count is nonnegative and fits in the second list
    Return whether both cuts exist`},walkthrough:`1. The search list has 2 entries, the other 8, and 5 entries must be on the left.
2. Cut 0 leaves the second list responsible for all 5; it has 8 available.
3. Both counts fit, so return true.`,pythonWalkthrough:`1. The search list has 2 entries, the other 8, and 5 entries must be on the left.
2. Cut 0 leaves the second list responsible for all 5; it has 8 available.
3. Both counts fit, so return true.`,explanation:"With lengths 2 and 8, every cut of the shorter list works as a count. Cutting the longer list at zero would ask the shorter list for five. The shorter list is the safe search axis when half is the median partition size.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 8
half = 5
x = 0
Output = true`}],n=[{args:[2,8,5,0],want:!0},{args:[8,2,5,0],want:!1},{args:[2,8,5,2],want:!0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
