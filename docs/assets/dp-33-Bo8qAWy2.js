const e=`You may take from at most one of two adjacent houses holding [4, 5]. Return 5.

**Examples**

\`\`\`text
first = 4
second = 5
Output = 5
\`\`\`

\`\`\`text
first = 7
second = 2
Output = 7
\`\`\``,o=[{title:"Choose from two houses",intuition:"The two houses share an edge, so either single nonnegative value is legal and taking both is forbidden.",approach:"Compare the two legal one-house choices.",hints:["Which selections obey the neighboring-house rule?"],code:`function solve(first, second) {
    return Math.max(first, second);
}`,pythonCode:`def solve(first, second):
    return max(first, second)`,englishPseudocode:{javascript:`FUNCTION choose from two houses
    Compare the values of the two houses
    Return the larger legal total`,python:`FUNCTION choose from two houses
    Compare the values of the two houses
    Return the larger legal total`},walkthrough:`The first house offers 4.
The second offers 5.
Taking both is illegal. Return 5.`,pythonWalkthrough:`The first house offers 4.
The second offers 5.
Taking both is illegal. Return 5.`,explanation:"With nonnegative values, skipping both cannot improve the best legal single-house choice.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 4
second = 5
Output = 5`}],t=[{args:[4,5],want:5},{args:[7,2],want:7}],n={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
