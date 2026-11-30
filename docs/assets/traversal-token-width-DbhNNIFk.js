const e=`At a character boundary, a leading 0 starts a one-bit character and a leading 1 starts a two-bit character. Return the next boundary after i. The current character is complete.

**Examples**

\`\`\`text
bits = [1, 0, 0]
i = 0
Output = 2
\`\`\`

\`\`\`text
bits = [0, 1, 1]
i = 0
Output = 1
\`\`\``,t=[{title:"Advance past one encoded character",intuition:"Only the leading bit determines the width. Skip the entire current character before reading another leader.",approach:"Read the bit at the current boundary and advance by the width it specifies.",hints:["Should the second bit of a two-bit character be decoded separately?"],code:`function solve(bits, i) {
    if (bits[i] === 0) return i + 1;
    return i + 2;
}`,pythonCode:`def solve(bits, i):
    if bits[i] == 0:
        return i + 1
    return i + 2`,englishPseudocode:{javascript:`FUNCTION advance past one encoded character
    Read the leading bit at the current boundary
    If it is zero, move forward one slot
    Otherwise move forward two slots`,python:`FUNCTION advance past one encoded character
    Read the leading bit at the current boundary
    If it is zero, move forward one slot
    Otherwise move forward two slots`},explanation:"A zero inside a two-bit character belongs to that character. Reading only at boundaries prevents treating its second bit as another leader.",walkthrough:"In [1,0,0], index 0 holds a 1. The character consumes indices 0 and 1. The next boundary is 2.",pythonWalkthrough:"In [1,0,0], index 0 holds a 1. The character consumes indices 0 and 1. The next boundary is 2.",example:`bits = [1, 0, 0]
i = 0
Output = 2`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[[1,0,0],0],want:2},{args:[[0,1,1],0],want:1},{args:[[0,1,1],1],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
