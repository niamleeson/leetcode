const e=`Digits may be 0, 1 or 2. Given a required sum of 2 and one position left, list its possible digits.

**Examples**

\`\`\`text
digits = [0, 1, 2]
needed = 2
Output = [2]
\`\`\`

\`\`\`text
digits = [1, 3]
needed = 2
Output = []
\`\`\``,t=[{title:"Complete one digit",intuition:"With one position left, the chosen digit must supply the entire missing sum.",approach:"Compare the final missing sum with each allowed digit.",hints:["With just one slot left, can any later digit correct a shortfall?"],code:`function solve(digits, needed) {
    return digits.filter(digit => digit === needed);
}`,pythonCode:`def solve(digits, needed):
    return [digit for digit in digits if digit == needed]`,englishPseudocode:{javascript:`FUNCTION complete the final position
    Keep each allowed digit that equals the amount still needed
    Return the possible endings`,python:`FUNCTION complete the final position
    Keep each allowed digit that equals the amount still needed
    Return the possible endings`},walkthrough:`Try 0: short of 2.
Try 1: still short.
Try 2: exact.
Return [2].`,pythonWalkthrough:`Try 0: short of 2.
Try 1: still short.
Try 2: exact.
Return [2].`,explanation:"Zero is a valid choice whenever the permitted digits include zero and the remaining sum is zero.",timeComplexity:"O(D)",spaceComplexity:"O(D)",variables:{D:"Number of distinct allowed digits."},example:`digits = [0, 1, 2]
needed = 2
Output = [2]`}],i=[{args:[[0,1,2],2],want:[2]},{args:[[1,3],2],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
