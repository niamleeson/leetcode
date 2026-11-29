const n=`Count the two-position strings from 00 through 24 whose digits sum to 4. Remember whether the current prefix still equals the bound's prefix.

Use a decimal upper bound with one through 15 digits. Leading zeros are valid padding and the digit sum is a nonnegative whole number.

**Examples**

\`\`\`text
bound = "24"
target = 4
Output = 3
\`\`\`

\`\`\`text
bound = "09"
target = 0
Output = 1
\`\`\``,e=[{title:"Carry the bound into the count",intuition:"A smaller prefix releases all later positions from the upper limit. Equal prefixes still have to follow the bound.",approach:"Try each digit within the active limit and reuse counts with the same position, sum, and bound status.",hints:["If an earlier digit was smaller, can matching a later digit make the bound tight again?"],code:`function solve(bound, target) {
    const countMemo = new Map();
    function count(i, needed, tight) {
        const key = JSON.stringify([i, needed, tight]);
        if (countMemo.has(key)) return countMemo.get(key);
        if (needed < 0) {
            const answer = 0;
            countMemo.set(key, answer);
            return answer;
        }
        if (i === bound.length) {
            const answer = Number(needed === 0);
            countMemo.set(key, answer);
            return answer;
        }
        let cap = (tight ? Number(bound[i]) : 9);
        let ways = 0;
        for (let digit = 0; digit < cap + 1; digit++) {
            ways += count(i + 1, needed - digit, tight && (digit === cap));
        }
        const answer = ways;
        countMemo.set(key, answer);
        return answer;
    }
    return count(0, target, true);
}`,pythonCode:`from functools import cache

def solve(bound, target):
    @cache
    def count(i, needed, tight):
        if needed < 0:
            return 0
        if i == len(bound):
            return int(needed == 0)
        cap = int(bound[i]) if tight else 9
        ways = 0
        for digit in range(cap + 1):
            ways += count(i + 1, needed - digit, tight and digit == cap)
        return ways
    return count(0, target, True)`,englishPseudocode:{javascript:`FUNCTION count bounded digit strings
    Track the next position, missing sum and whether the prefix equals the bound
        Reject overspent sums and count only exact final sums
        Try every legal next digit
        Keep the bound active only when its digit is matched
        Add and cache the counts for all legal continuations
    Start with an empty prefix`,python:`FUNCTION count bounded digit strings
    Track the next position, missing sum and whether the prefix equals the bound
        Reject overspent sums and count only exact final sums
        Try every legal next digit
        Keep the bound active only when its digit is matched
        Add and cache the counts for all legal continuations
    Start with an empty prefix`},walkthrough:`With bound 24 and sum 4, the first digit may be 0, 1 or 2.
Their legal endings are 04, 13 and 22.
Each contributes one. Return 3.`,pythonWalkthrough:`With bound 24 and sum 4, the first digit may be 0, 1 or 2.
Their legal endings are 04, 13 and 22.
Each contributes one. Return 3.`,explanation:"The flag stays false once the prefix falls below the bound. This permits every legal suffix exactly once.",timeComplexity:"O(10 × L × (S + 10))",spaceComplexity:"O(L × (S + 10))",variables:{L:"Number of digits in the bound.",S:"Required sum."},example:`bound = "24"
target = 4
Output = 3`}],t=[{args:["24",4],want:3},{args:["09",0],want:1}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
