const t=`Between outside boundaries both worth one, compare the two burst orders for [2, 3]. Record which balloon should be last.

Give the two nonnegative balloon values in row order. Outside neighbors are worth one. Return [last balloon index, best payout].

**Examples**

\`\`\`text
a = 2
b = 3
Output = [1, 9]
\`\`\`

\`\`\`text
a = 5
b = 2
Output = [0, 15]
\`\`\`

\`\`\`text
a = 1
b = 1
Output = [0, 2]
\`\`\``,e=[{title:"Choose the last of two balloons",intuition:"With outside values of one, bursting either of two balloons first earns their product. The balloon left for last then earns its own value. Return its index and total, preferring index zero for ties.",approach:"Evaluate both candidates for the final balloon, remember the larger payout, and return both the choice and payout.",hints:["After the first burst, what values still surround the last balloon?"],code:`function solve(a, b) {
    let lastA = (a * b) + a;
    let lastB = (a * b) + b;
    if (lastA >= lastB) {
        return [0, lastA];
    }
    return [1, lastB];
}`,pythonCode:`def solve(a, b):
    lastA = a * b + a
    lastB = a * b + b
    if lastA >= lastB:
        return [0, lastA]
    return [1, lastB]`,englishPseudocode:{javascript:`FUNCTION choose which of two balloons to leave for last
    Price bursting the second first and then the first
    Price bursting the first first and then the second
    Return the better last position and total reward`,python:`FUNCTION choose which of two balloons to leave for last
    Price bursting the second first and then the first
    Price bursting the first first and then the second
    Return the better last position and total reward`},walkthrough:`1. Leave the 2 balloon for last: bursting 3 between 2 and 1 earns 6, then 2 earns 2, total 8.
2. Leave the 3 balloon for last: bursting 2 between 1 and 3 earns 6, then 3 earns 3, total 9.
3. Return [1,9].`,pythonWalkthrough:`1. Leave the 2 balloon for last: bursting 3 between 2 and 1 earns 6, then 2 earns 2, total 8.
2. Leave the 3 balloon for last: bursting 2 between 1 and 3 earns 6, then 3 earns 3, total 9.
3. Return [1,9].`,explanation:"The first burst and the last burst use different neighbors. Recomputing the second payout with only the outside ones remaining preserves the correct order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 3
Output = [1, 9]`}],n=[{args:[2,3],want:[1,9]},{args:[5,2],want:[0,15]},{args:[1,1],want:[0,2]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
