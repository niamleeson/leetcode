const n=`Two signs describe successive comparisons, each −1, 0 or 1. Given the prior alternating run length in elements, return the length ending at the new element.

**Examples**

\`\`\`text
length = 2
oldSign = -1
newSign = 1
Output = 3
\`\`\`

\`\`\`text
length = 4
oldSign = 1
newSign = 1
Output = 2
\`\`\`

\`\`\`text
length = 3
oldSign = 1
newSign = 0
Output = 1
\`\`\``,e=[{title:"Extend an alternating run",intuition:"A change in comparison direction keeps the whole run alive.",approach:"On equality, start over with the new element. Otherwise keep only the latest unequal pair.",hints:["Two unequal neighbors already form a run of length two."],code:`function solve(length, oldSign, newSign) {
    if (newSign === 0) return 1;
    if (newSign === -oldSign) return length + 1;
    return 2;
}`,pythonCode:`def solve(length, oldSign, newSign):
    if newSign == 0:
        return 1
    if newSign == -oldSign:
        return length + 1
    return 2`,englishPseudocode:{javascript:`FUNCTION Extend an alternating run
    On equality, start over with the new element.
    If the direction reverses, extend the old run.
    Otherwise keep only the latest unequal pair.`,python:`FUNCTION Extend an alternating run
    On equality, start over with the new element.
    If the direction reverses, extend the old run.
    Otherwise keep only the latest unequal pair.`},walkthrough:`For [3, 1, 4], the first pair falls, making length two.
The next pair rises, so the run grows to three.`,pythonWalkthrough:`For [3, 1, 4], the first pair falls, making length two.
The next pair rises, so the run grows to three.`,explanation:"When comparisons repeat, the newest pair still alternates vacuously, but the previous pair cannot remain.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`length = 2
oldSign = -1
newSign = 1
Output = 3`}],t=[{args:[2,-1,1],want:3},{args:[4,1,1],want:2},{args:[3,1,0],want:1}],r={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,r as default,n as descriptionMarkdown,e as solutions};
