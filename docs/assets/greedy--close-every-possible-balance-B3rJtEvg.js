const e=`A prefix with wildcards can finish with any unmatched-open count from low through high, inclusive. Append one literal closing bracket. Return the smallest and largest remaining legal counts, or an empty list if every possibility fails.

**Examples**

\`\`\`text
low = 0
high = 2
Output = [0, 1]
\`\`\`

\`\`\`text
low = 0
high = 0
Output = []
\`\`\`

\`\`\`text
low = 2
high = 3
Output = [1, 2]
\`\`\``,n=[{title:"Close every possible balance",intuition:"Only positive balances have a partner for the new close. Every surviving balance loses one.",approach:"Test whether the largest possible balance can pay for a close, then shift the feasible endpoints.",hints:["When zero is present, other balances in the same range may still survive."],code:`function solve(low, high) {
    if (high === 0) return [];
    return [Math.max(0, low - 1), high - 1];
}`,pythonCode:`def solve(low, high):
    if high == 0:
        return []
    return [max(0, low - 1), high - 1]`,englishPseudocode:{javascript:`FUNCTION Close every possible balance
    If the largest possible count is zero, return no legal range.
    Use one opening from every surviving possibility.
    Return the shifted endpoints, keeping the smallest legal count at least zero.`,python:`FUNCTION Close every possible balance
    If the largest possible count is zero, return no legal range.
    Use one opening from every surviving possibility.
    Return the shifted endpoints, keeping the smallest legal count at least zero.`},walkthrough:`The prefix permits counts 0, 1 and 2.
Appending a close rules out 0. Counts 1 and 2 become 0 and 1.
Return [0, 1].`,pythonWalkthrough:`The prefix permits counts 0, 1 and 2.
Appending a close rules out 0. Counts 1 and 2 become 0 and 1.
Return [0, 1].`,explanation:"The smallest balance may vanish while a higher one survives. A zero maximum rules out every possible interpretation.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`low = 0
high = 2
Output = [0, 1]`}],t=[{args:[0,2],want:[0,1]},{args:[0,0],want:[]},{args:[2,3],want:[1,2]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
