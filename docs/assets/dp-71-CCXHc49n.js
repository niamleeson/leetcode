const n=`Use counts for totals 1 and 2 to count sequences for 3. Each final coin gives a distinct group of sequences.

**Examples**

\`\`\`text
coins = [1, 2]
counts = [1, 1, 2]
Output = 3
\`\`\`

\`\`\`text
coins = [2]
counts = [1, 0]
Output = 1
\`\`\``,t=[{title:"Count sequences by their last coin",intuition:"The supplied counts give ordered payments for every amount below the new target, starting with one for zero. All payments ending in a particular final coin come from paying the remainder first.",approach:"For each possible final coin, add the earlier sequence count for its remainder.",hints:["After fixing a final coin, what amount must the earlier coins make?"],code:`function solve(coins, counts) {
    const target = counts.length;
    let total = 0;
    for (const coin of coins) {
        if (coin <= target) {
            total += counts[target - coin];
        }
    }
    return total;
}`,pythonCode:`def solve(coins, counts):
    target = len(counts)
    total = 0
    for coin in coins:
        if coin <= target:
            total += counts[target - coin]
    return total`,englishPseudocode:{javascript:`FUNCTION count sequences by their last coin
    Use the next missing amount as the target
    For each distinct coin small enough to finish this target:
        Add the known count for the remainder before the final coin
    Return the combined sequence count`,python:`FUNCTION count sequences by their last coin
    Use the next missing amount as the target
    For each distinct coin small enough to finish this target:
        Add the known count for the remainder before the final coin
    Return the combined sequence count`},walkthrough:`For coins [1, 2], counts [1, 1, 2] cover amounts 0, 1, 2. The new target is 3.
End with a 1: the preceding amount 2 has two sequences.
End with a 2: the preceding amount 1 has one sequence.
Return 2 + 1 = 3.`,pythonWalkthrough:`For coins [1, 2], counts [1, 1, 2] cover amounts 0, 1, 2. The new target is 3.
End with a 1: the preceding amount 2 has two sequences.
End with a 2: the preceding amount 1 has one sequence.
Return 2 + 1 = 3.`,explanation:"Different final denominations separate the ordered payments into disjoint groups.",timeComplexity:"O(K + 1)",spaceComplexity:"O(1)",variables:{K:"Number of positive denominations."},example:`coins = [1, 2]
counts = [1, 1, 2]
Output = 3`}],e=[{args:[[1,2],[1,1,2]],want:3},{args:[[2],[1,0]],want:1}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
