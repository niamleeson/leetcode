const t=`The first day pays first coins and each later day pays one more coin. Given the starting payout and positive number of days, return the total without visiting every day. Both inputs are positive integers.

**Examples**

\`\`\`text
first = 2
days = 3
Output = 9
\`\`\`

\`\`\`text
first = 5
days = 2
Output = 11
\`\`\``,a=[{title:"Sum consecutive daily payouts",intuition:"Pair the original sequence with its reversal. Every pair has the same sum: the first payout plus the last.",approach:"Find the final payout after all daily increases. Add the first and last payout to get the common size of a pair. Count one such pair for each day, then halve the doubled total. Return the total payout.",hints:["This pairing counts every coin twice."],code:`function solve(first, days) {
    const last = first + days - 1;
    return (first + last) * days / 2;
}`,pythonCode:`def solve(first, days):
    last = first + days - 1
    return (first + last) * days // 2`,englishPseudocode:{javascript:`FUNCTION Sum consecutive daily payouts with first, days
    Find the final payout after all daily increases.
    Add the first and last payout to get the common size of a pair.
    Count one such pair for each day, then halve the doubled total.
    Return the total payout.`,python:`FUNCTION Sum consecutive daily payouts with first, days
    Find the final payout after all daily increases.
    Add the first and last payout to get the common size of a pair.
    Count one such pair for each day, then halve the doubled total.
    Return the total payout.`},walkthrough:`1. Starting at 2 for three days pays 2, 3, 4.
2. Pair them with 4, 3, 2: each pair sums to 6.
3. Three pairs total 18. Halve it to get the original total 9.`,pythonWalkthrough:`1. Starting at 2 for three days pays 2, 3, 4.
2. Pair them with 4, 3, 2: each pair sums to 6.
3. Three pairs total 18. Halve it to get the original total 9.`,explanation:"Pairing also works for an odd number of days because the middle payout pairs with itself in the doubled sequence.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 2
days = 3
Output = 9`}],e=[{args:[2,3],want:9},{args:[5,2],want:11},{args:[8,1],want:8}],n={descriptionMarkdown:t,solutions:a,cases:e};export{e as cases,n as default,t as descriptionMarkdown,a as solutions};
