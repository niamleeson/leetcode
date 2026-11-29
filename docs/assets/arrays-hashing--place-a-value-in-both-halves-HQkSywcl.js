const e=`Return the two zero-based positions where index i of an array of length n appears after the array is repeated twice. Assume i is a valid original index.

**Examples**

\`\`\`text
n = 3
i = 1
Output = [1, 4]
\`\`\`

\`\`\`text
n = 1
i = 0
Output = [0, 1]
\`\`\``,t=[{title:"Place a value in both halves",intuition:"Both copies preserve the original order. The second copy starts immediately after the first.",approach:"Keep the position in the first copy. Return the two positions.",hints:["Where does the second copy begin?"],code:`function solve(n, i) {
    return [i, n + i];
}`,pythonCode:`def solve(n, i):
    return [i, n + i]`,englishPseudocode:{javascript:`FUNCTION place a value in both halves
    Keep the position in the first copy
    Move ahead by one entire copy for the second position
    Return the two positions`,python:`FUNCTION place a value in both halves
    Keep the position in the first copy
    Move ahead by one entire copy for the second position
    Return the two positions`},walkthrough:`The first copy has length 3, with positions 0 through 2.
Its index 1 stays at 1. The next copy begins at 3, so its matching position is 4.
Return [1, 4].`,pythonWalkthrough:`The first copy has length 3, with positions 0 through 2.
Its index 1 stays at 1. The next copy begins at 3, so its matching position is 4.
Return [1, 4].`,explanation:"Moving every index by the same length preserves its distance from the beginning of its copy.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 3
i = 1
Output = [1, 4]`}],n=[{args:[3,1],want:[1,4]},{args:[1,0],want:[0,1]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
