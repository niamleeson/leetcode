const e=`Given a target string and the number of letters already taken from each source, return the next required character, or the empty string when finished. Their sum never exceeds the target length.

**Examples**

\`\`\`text
target = "abcd"
usedA = 1
usedB = 1
Output = "c"
\`\`\`

\`\`\`text
target = "ab"
usedA = 1
usedB = 1
Output = ""
\`\`\``,t=[{title:"Locate the next interleaving letter",intuition:"Each move consumes one target letter and advances exactly one source.",approach:"Count the letters used across both sources. Return the target letter immediately after the consumed prefix.",hints:["The target position follows from the two source positions."],code:`function solve(target, usedA, usedB) {
    const used = usedA + usedB;
    if (used === target.length) return "";
    return target[used];
}`,pythonCode:`def solve(target, usedA, usedB):
    used = usedA + usedB
    if used == len(target):
        return ""
    return target[used]`,englishPseudocode:{javascript:`FUNCTION Locate the next interleaving letter
    Count the letters used across both sources.
    If the target is complete, return the empty string.
    Return the target letter immediately after the consumed prefix.`,python:`FUNCTION Locate the next interleaving letter
    Count the letters used across both sources.
    If the target is complete, return the empty string.
    Return the target letter immediately after the consumed prefix.`},walkthrough:`Target "abcd", one letter used from each source.
Two target letters are already matched, so the next required letter is c.`,pythonWalkthrough:`Target "abcd", one letter used from each source.
Two target letters are already matched, so the next required letter is c.`,explanation:"A pair of source indices completely identifies the remaining interleaving problem.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`target = "abcd"
usedA = 1
usedB = 1
Output = "c"`}],r=[{args:["abcd",1,1],want:"c"},{args:["ab",1,1],want:""}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
