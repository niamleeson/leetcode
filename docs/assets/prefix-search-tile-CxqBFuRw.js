const e=`A known periodic shift of width w agrees wherever it overlaps a word of length n. Return whether this width makes at least two whole blocks. Assume 1 ≤ w ≤ n.

**Examples**

\`\`\`text
n = 6
w = 2
Output = true
\`\`\`

\`\`\`text
n = 5
w = 2
Output = false
\`\`\``,t=[{title:"Can this shift tile the entire word?",intuition:"Matching on the overlap permits a partial last block. Repetition of a substring requires whole copies and at least two of them.",hints:["What remains after two ab blocks in ababa?"],approach:"Require a width smaller than n and check whether dividing the length into blocks leaves no remainder.",code:`function solve(n, w) {
    return w < n && n % w === 0;
}`,pythonCode:`def solve(n, w):
    return w < n and n % w == 0`,englishPseudocode:{javascript:`FUNCTION test complete tiling
    If the block is the whole word, return false
    Return whether equal blocks fill the length without a leftover`,python:`FUNCTION test complete tiling
    If the block is the whole word, return false
    Return whether equal blocks fill the length without a leftover`},walkthrough:"Length 6, width 2: three complete blocks, true. Length 5, width 2: two blocks plus one letter, false. Length 4, width 4: only one copy, false.",pythonWalkthrough:"Length 6, width 2: three complete blocks, true. Length 5, width 2: two blocks plus one letter, false. Length 4, width 4: only one copy, false.",explanation:"The overlap guarantees identical letters one block apart. The divisibility test decides whether the final block is complete.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 6
w = 2
Output = true`}],n=[{args:[6,2],want:!0},{args:[5,2],want:!1},{args:[4,4],want:!1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
