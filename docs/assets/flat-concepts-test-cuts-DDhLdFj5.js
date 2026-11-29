const e=`One log of integer length length exceeds cap but is at most twice cap. Return the least product of two positive piece lengths, testing only cuts that let both pieces fit. Use cap from 1 to 20.

**Examples**

\`\`\`text
length = 8
cap = 5
Output = 15
\`\`\`

\`\`\`text
length = 2
cap = 1
Output = 1
\`\`\``,t=[{title:"Try the legal cuts before choosing the cheapest",intuition:"Trying every feasible cut makes it possible to see why using one extreme cut works.",hints:["When one piece fits, what still needs checking?"],approach:"Check both piece lengths before comparing their products.",code:`function solve(length, cap) {
    let best = Infinity;
    for (let left = 1; left < length; left++) {
        const right = length - left;
        if (left <= cap && right <= cap) best = Math.min(best, left * right);
    }
    return best;
}`,pythonCode:`def solve(length, cap):
    best = float("inf")
    for left in range(1, length):
        right = length - left
        if left <= cap and right <= cap:
            best = min(best, left * right)
    return best`,walkthrough:`For length 8 and cap 5, cuts with a piece longer than 5 fail. The feasible pairs are (3,5), (4,4), and (5,3).
Their costs are 15, 16, and 15. Return 15.`,pythonWalkthrough:`For length 8 and cap 5, cuts with a piece longer than 5 fail. The feasible pairs are (3,5), (4,4), and (5,3).
Their costs are 15, 16, and 15. Return 15.`,explanation:"As one piece grows toward the middle the product increases, so the minimum lies at a feasible extreme. The next exercise uses that observation directly.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"total log length"},englishPseudocode:{javascript:`FUNCTION try the legal cuts before choosing the cheapest
    Try every cut between consecutive length units
        Reject a cut if either piece exceeds the limit
        Otherwise keep the smallest product seen
    Return the best feasible cost`,python:`FUNCTION try the legal cuts before choosing the cheapest
    Try every cut between consecutive length units
        Reject a cut if either piece exceeds the limit
        Otherwise keep the smallest product seen
    Return the best feasible cost`},example:`length = 8
cap = 5
Output = 15`}],n=[{args:[8,5],want:15},{args:[2,1],want:1},{args:[7,4],want:12}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
