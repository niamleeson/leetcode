const e=`A valid prefix already has openCount unmatched openings. Append the literal bracket ch, either ( or ). Return the new count or −1 if this closing bracket has no partner.

**Examples**

\`\`\`text
openCount = 0
ch = ")"
Output = -1
\`\`\`

\`\`\`text
openCount = 0
ch = "("
Output = 1
\`\`\`

\`\`\`text
openCount = 2
ch = ")"
Output = 1
\`\`\``,n=[{title:"Match one literal bracket",intuition:"A closing bracket needs a partner that appeared earlier.",approach:"Count one more outstanding opening for an open bracket and use one outstanding opening for a close.",hints:["Does a future opening help a close that arrives now?"],code:`function solve(openCount, ch) {
    if (ch === "(") return openCount + 1;
    return openCount - 1;
}`,pythonCode:`def solve(openCount, ch):
    if ch == "(":
        return openCount + 1
    return openCount - 1`,englishPseudocode:{javascript:`FUNCTION Match one literal bracket
    If the next bracket opens, add one unmatched opening.
    Otherwise use one opening and return the remainder, which is negative when there was no partner.`,python:`FUNCTION Match one literal bracket
    If the next bracket opens, add one unmatched opening.
    Otherwise use one opening and return the remainder, which is negative when there was no partner.`},walkthrough:`The prefix "()" has zero unmatched openings.
A new closing bracket needs one. No partner is waiting, so taking one leaves −1.
Return −1 to mark the impossible prefix.`,pythonWalkthrough:`The prefix "()" has zero unmatched openings.
A new closing bracket needs one. No partner is waiting, so taking one leaves −1.
Return −1 to mark the impossible prefix.`,explanation:"Once a literal prefix has more closes than opens, extending it cannot supply a partner in the past.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`openCount = 0
ch = ")"
Output = -1`}],t=[{args:[0,")"],want:-1},{args:[0,"("],want:1},{args:[2,")"],want:1}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
