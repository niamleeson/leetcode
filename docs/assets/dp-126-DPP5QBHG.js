const e=`Turn “a” into “b” with only inserts and deletes. Compare the two possible final operations using the shorter-prefix costs.

The two numbers are the shorter-prefix costs before the final deletion and insertion respectively. The final letters differ.

**Examples**

\`\`\`text
deletionBase = 1
insertionBase = 1
Output = 2
\`\`\`

\`\`\`text
deletionBase = 2
insertionBase = 0
Output = 1
\`\`\``,t=[{title:"Choose between inserting and deleting",intuition:"For a mismatch, the final edit is either a deletion or an insertion. Both cost one plus the supplied cost before that edit.",approach:"Take the smaller supplied shorter-prefix cost and charge one operation.",hints:["Compare the answers for the smaller prefixes before paying for the final operation."],code:`function solve(deletionBase, insertionBase) {
    return 1 + Math.min(deletionBase, insertionBase);
}`,pythonCode:`def solve(deletionBase, insertionBase):
    return 1 + min(deletionBase, insertionBase)`,englishPseudocode:{javascript:`FUNCTION price a mismatch using insertion and deletion
    Compare the costs already paid before the two possible last edits
    Add one for the cheaper final edit and return the total`,python:`FUNCTION price a mismatch using insertion and deletion
    Compare the costs already paid before the two possible last edits
    Add one for the cheaper final edit and return the total`},walkthrough:`1. For a to b, ending with a deletion needs the previous transformation from empty to b, cost 1.
2. Ending with an insertion needs the previous transformation from a to empty, also cost 1.
3. The cheaper prior cost is 1. Add one final operation and return 2.`,pythonWalkthrough:`1. For a to b, ending with a deletion needs the previous transformation from empty to b, cost 1.
2. Ending with an insertion needs the previous transformation from a to empty, also cost 1.
3. The cheaper prior cost is 1. Add one final operation and return 2.`,explanation:"This exercise allows two different edits on a mismatch. Once replacement is added, it will require a third prior cost.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`deletionBase = 1
insertionBase = 1
Output = 2`}],n=[{args:[1,1],want:2},{args:[2,0],want:1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
