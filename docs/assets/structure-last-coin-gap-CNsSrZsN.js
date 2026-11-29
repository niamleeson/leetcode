const e=`Two coprime coin values a and b are both at least 2 and at most 100. Given unlimited copies, return the largest nonnegative amount that cannot be paid exactly. The multiples 0, b, …, (a−1)b are the first reachable representatives of the a possible remainders modulo a.

**Examples**

\`\`\`text
a = 3
b = 5
Output = 7
\`\`\`

\`\`\`text
a = 2
b = 7
Output = 5
\`\`\``,t=[{title:"Find the last unreachable coin total",intuition:"For each remainder, all amounts from its first representative onward can be reached by adding a. Its last missed amount is one a below that representative.",hints:["Which first representative is farthest from zero?"],approach:"Find the largest of the first representatives, then step down once by a.",explanation:"Coprimality makes the first a multiples of b visit distinct remainders. This gives the two-coin Frobenius formula.",code:`function solve(a, b) {
    const lastStart = (a - 1) * b;
    return lastStart - a;
}`,pythonCode:`def solve(a, b):
    last_start = (a - 1) * b
    return last_start - a`,englishPseudocode:{javascript:`FUNCTION find the last unreachable coin total
    Find the largest starting representative across all remainder classes.
    Step back by one coin of value a.
    Return that final missed amount.`,python:`FUNCTION find the last unreachable coin total
    Find the largest starting representative across all remainder classes.
    Step back by one coin of value a.
    Return that final missed amount.`},walkthrough:`With 3 and 5 the first reachable representatives are 0, 5, and 10.
Their last missed values are −3, 2, and 7.
The largest missed amount is 7. Return 7.`,pythonWalkthrough:`With 3 and 5 the first reachable representatives are 0, 5, and 10.
Their last missed values are −3, 2, and 7.
The largest missed amount is 7. Return 7.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 3
b = 5
Output = 7`}],a=[{args:[3,5],want:7},{args:[2,7],want:5},{args:[4,7],want:17}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
