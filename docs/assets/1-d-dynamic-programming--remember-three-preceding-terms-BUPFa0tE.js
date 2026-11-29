const e=`Given consecutive Tribonacci values a, b, c, return the three values needed for the next update. Each new term is the sum of the previous three.

**Examples**

\`\`\`text
a = 0
b = 1
c = 1
Output = [1, 1, 2]
\`\`\`

\`\`\`text
a = 1
b = 1
c = 2
Output = [1, 2, 4]
\`\`\``,t=[{title:"Remember three preceding terms",intuition:"The window drops the oldest term only after using it.",approach:"Combine all three known terms to form the next term. Return the two surviving terms followed by the new one.",hints:["Save the new value before overwriting an old one."],code:`function solve(a, b, c) {
    const next = a + b + c;
    return [b, c, next];
}`,pythonCode:`def solve(a, b, c):
    nextTerm = a + b + c
    return [b, c, nextTerm]`,englishPseudocode:{javascript:`FUNCTION Remember three preceding terms
    Combine all three known terms to form the next term.
    Return the two surviving terms followed by the new one.`,python:`FUNCTION Remember three preceding terms
    Combine all three known terms to form the next term.
    Return the two surviving terms followed by the new one.`},walkthrough:`Starting at [0, 1, 1], the next term is 2.
Drop 0 and append 2 to get [1, 1, 2].`,pythonWalkthrough:`Starting at [0, 1, 1], the next term is 2.
Drop 0 and append 2 to get [1, 1, 2].`,explanation:"A constant-size window contains every dependency for the next position.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 0
b = 1
c = 1
Output = [1, 1, 2]`}],n=[{args:[0,1,1],want:[1,1,2]},{args:[1,1,2],want:[1,2,4]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
