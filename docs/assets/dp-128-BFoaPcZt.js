const e=`For “a” and “b”, compare replacing the letter with deleting and then inserting. Fill this single mismatch cell with the new rule.

The inputs are the costs of shorter prefixes before a final deletion, insertion and replacement. The final letters differ.

**Examples**

\`\`\`text
deletionBase = 1
insertionBase = 1
replacementBase = 0
Output = 1
\`\`\`

\`\`\`text
deletionBase = 0
insertionBase = 2
replacementBase = 1
Output = 1
\`\`\``,t=[{title:"Allow one replacement",intuition:"A replacement handles both mismatching final letters at once, so its earlier cost is the diagonal cell. The other two choices still remain.",approach:"Compare all three predecessor costs before adding a single edit.",hints:["Which two prefixes remain before replacing the last letter?"],code:`function solve(deletionBase, insertionBase, replacementBase) {
    return 1 + Math.min(deletionBase, insertionBase, replacementBase);
}`,pythonCode:`def solve(deletionBase, insertionBase, replacementBase):
    return 1 + min(deletionBase, insertionBase, replacementBase)`,englishPseudocode:{javascript:`FUNCTION price one mismatch with replacement allowed
    Compare the shorter-prefix costs before a deletion, insertion, or replacement
    Pay one operation after the cheapest of those costs
    Return the resulting cost`,python:`FUNCTION price one mismatch with replacement allowed
    Compare the shorter-prefix costs before a deletion, insertion, or replacement
    Pay one operation after the cheapest of those costs
    Return the resulting cost`},walkthrough:`1. For a to b the deletion and insertion base costs are both 1.
2. Before replacing a with b both prefixes are empty, at cost 0.
3. Choose the diagonal base and add one replacement. Return 1.`,pythonWalkthrough:`1. For a to b the deletion and insertion base costs are both 1.
2. Before replacing a with b both prefixes are empty, at cost 0.
3. Choose the diagonal base and add one replacement. Return 1.`,explanation:"Even if the letters differ, replacement can use the entire shared earlier prefix. That makes replacing one letter cheaper than deleting it and inserting another.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`deletionBase = 1
insertionBase = 1
replacementBase = 0
Output = 1`}],n=[{args:[1,1,0],want:1},{args:[0,2,1],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
