const e=`The current digit bit is 0 or 1. Flags zero and one say which next branches of a binary trie exist. At least one exists. Return the branch bit that maximizes the exclusive-or at this position.

**Examples**

\`\`\`text
bit = 1
zero = true
one = true
Output = 0
\`\`\`

\`\`\`text
bit = 1
zero = false
one = true
Output = 1
\`\`\``,t=[{title:"Choose one bit to maximize a mismatch",intuition:"A mismatched pair gives an exclusive-or digit of one. That is better than zero at the position being decided.",approach:"Prefer an available branch whose bit differs from the input bit. Fall back to the matching branch if necessary.",hints:["Which branch would make this position differ?"],code:`function solve(bit, zero, one) {
    const preferred = 1 - bit;
    if (preferred === 0 && zero) return 0;
    if (preferred === 1 && one) return 1;
    return bit;
}`,pythonCode:`def solve(bit, zero, one):
    preferred = 1 - bit
    if (preferred == 0 and zero) or (preferred == 1 and one):
        return preferred
    return bit`,englishPseudocode:{javascript:`FUNCTION choose one bit to maximize a mismatch
    First try the bit opposite the input digit
    If that branch exists, choose it
    Otherwise use the available matching branch`,python:`FUNCTION choose one bit to maximize a mismatch
    First try the bit opposite the input digit
    If that branch exists, choose it
    Otherwise use the available matching branch`},walkthrough:`The input bit is 1 and both branches are available.
Branch 0 gives a mismatch and branch 1 gives a match.
Return 0.`,pythonWalkthrough:`The input bit is 1 and both branches are available.
Branch 0 gives a mismatch and branch 1 gives a match.
Return 0.`,explanation:"At this position a mismatch contributes one to the exclusive-or digit and a match contributes zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`bit = 1
zero = true
one = true
Output = 0`}],n=[{args:[1,!0,!0],want:0},{args:[1,!1,!0],want:1},{args:[0,!0,!1],want:0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
