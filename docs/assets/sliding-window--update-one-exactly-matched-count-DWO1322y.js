const e=`One alphabet slot requires need occurrences. Its count changes from before to after by one insertion or removal. Return the change in the number of alphabet slots matching their target exactly: −1, 0, or +1.

**Examples**

\`\`\`text
need = 2
before = 2
after = 3
Output = -1
\`\`\`

\`\`\`text
need = 2
before = 3
after = 2
Output = 1
\`\`\`

\`\`\`text
need = 2
before = 0
after = 1
Output = 0
\`\`\``,t=[{title:"Update one exactly matched count",intuition:"Only equality with the required count matters; exceeding it does not satisfy an exact match.",approach:"Look for a transition into or out of equality.",hints:["Compare equality before the change and after the change."],code:`function solve(need, before, after) {
    if (before === need && after !== need) {
        return -1;
    }
    if (before !== need && after === need) {
        return 1;
    }
    return 0;
}`,pythonCode:`def solve(need, before, after):
    if before == need and after != need:
        return -1
    if before != need and after == need:
        return 1
    return 0`,englishPseudocode:{javascript:`FUNCTION update an exact match
    If a previously exact count stops matching, lose one match
    If a previously unequal count becomes exact, gain one match
    Otherwise leave the match total unchanged`,python:`FUNCTION update an exact match
    If a previously exact count stops matching, lose one match
    If a previously unequal count becomes exact, gain one match
    Otherwise leave the match total unchanged`},walkthrough:`1. The target is 2 and a letter count rises from 2 to 3.
2. It used to match exactly; one surplus breaks the match.
3. Return −1.`,pythonWalkthrough:`1. The target is 2 and a letter count rises from 2 to 3.
2. It used to match exactly; one surplus breaks the match.
3. Return −1.`,explanation:"Adding or removing one copy can only alter the match status of that particular letter.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`need = 2
before = 2
after = 3
Output = -1`}],n=[{args:[2,2,3],want:-1},{args:[2,3,2],want:1},{args:[2,0,1],want:0},{args:[0,1,0],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
