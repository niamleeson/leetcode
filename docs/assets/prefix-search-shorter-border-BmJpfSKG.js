const e=`The prefix table of a word is supplied. Its current positive border length b is a prefix matching the ending. Return the next shorter border length or zero when none remains.

**Examples**

\`\`\`text
table = [0, 0, 1, 2, 3, 4, 5]
b = 5
Output = 3
\`\`\`

\`\`\`text
table = [0, 0, 1, 2, 3, 4, 5]
b = 3
Output = 1
\`\`\``,t=[{title:"Try the next shorter overlap",intuition:"If the whole word ends with a prefix of length b, its shorter matching endings are also endings of that b-letter prefix. Its table entry already tells you the longest of those.",hints:["Which table position describes the prefix of length five?"],approach:"Look up the prefix that ends at position b−1 and return its own longest proper border.",code:`function solve(table, b) {
    return table[b - 1];
}`,pythonCode:`def solve(table, b):
    return table[b - 1]`,englishPseudocode:{javascript:`FUNCTION find the next shorter overlap
    Look at the table entry for the current matching ending
    Return that ending’s own longest proper overlap`,python:`FUNCTION find the next shorter overlap
    Look at the table entry for the current matching ending
    Return that ending’s own longest proper overlap`},walkthrough:"The word abababa has border ababa, length 5. The entry for its last letter, at index 4, is 3. Both the prefix and suffix of ababa are aba, so this is the next shorter border of the whole word. Return 3.",pythonWalkthrough:"The word abababa has border ababa, length 5. The entry for its last letter, at index 4, is 3. Both the prefix and suffix of ababa are aba, so this is the next shorter border of the whole word. Return 3.",explanation:"Every shorter border of the whole word also ends the matched b-letter prefix, and each border of that prefix also matches the end of the whole word. Following this link loses no candidate and always reduces the length.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`table = [0, 0, 1, 2, 3, 4, 5]
b = 5
Output = 3`}],n=[{args:[[0,0,1,2,3,4,5],5],want:3},{args:[[0,0,1,2,3,4,5],3],want:1},{args:[[0,0,1],1],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
