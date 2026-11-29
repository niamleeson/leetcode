const n=`Add two positions. Save the count for each pair of positions left and sum still needed.

Use distinct allowed decimal digits and a length from zero through 15 so every exact count fits in a JavaScript number.

**Examples**

\`\`\`text
digits = [0, 1]
length = 2
target = 1
Output = 2
\`\`\`

\`\`\`text
digits = [0, 1, 2]
length = 4
target = 2
Output = 10
\`\`\``,t=[{title:"Cache the remaining digit sum",intuition:"Prefixes with the same number of unused positions and the same missing sum have identical possible endings.",approach:"Memoize suffix counts by positions left and the amount still needed.",hints:["What remains identical after two prefixes have spent the same digit sum?"],code:`function solve(digits, length, target) {
    const countMemo = new Map();
    function count(left, needed) {
        const key = JSON.stringify([left, needed]);
        if (countMemo.has(key)) return countMemo.get(key);
        if (needed < 0) {
            const answer = 0;
            countMemo.set(key, answer);
            return answer;
        }
        if (left === 0) {
            const answer = Number(needed === 0);
            countMemo.set(key, answer);
            return answer;
        }
        let ways = 0;
        for (const digit of digits) {
            ways += count(left - 1, needed - digit);
        }
        const answer = ways;
        countMemo.set(key, answer);
        return answer;
    }
    return count(length, target);
}`,pythonCode:`from functools import cache

def solve(digits, length, target):
    @cache
    def count(left, needed):
        if needed < 0:
            return 0
        if left == 0:
            return int(needed == 0)
        ways = 0
        for digit in digits:
            ways += count(left - 1, needed - digit)
        return ways
    return count(length, target)`,englishPseudocode:{javascript:`FUNCTION count digit completions
    Reuse a saved count for the same positions and remaining sum
        A sum already too large has no completions
        When no position remains, count only an exact sum
        Try each allowed digit and add its possible continuations
    Begin with the full length and target`,python:`FUNCTION count digit completions
    Reuse a saved count for the same positions and remaining sum
        A sum already too large has no completions
        When no position remains, count only an exact sum
        Try each allowed digit and add its possible continuations
    Begin with the full length and target`},walkthrough:`For two positions, digits 0 and 1, target 1: start at 0 and only 1 fits last.
Start at 1 and only 0 fits last.
Add one completion from each branch and return 2.`,pythonWalkthrough:`For two positions, digits 0 and 1, target 1: start at 0 and only 1 fits last.
Start at 1 and only 0 fits last.
Add one completion from each branch and return 2.`,explanation:"The base case accepts exactly the strings that fill every position and spend the required sum.",timeComplexity:"O(L × (S + D + 1) × D)",spaceComplexity:"O(L × (S + D + 1))",variables:{L:"Number of digit positions.",S:"Requested sum.",D:"Number of allowed digits (each between 0 and 9)."},example:`digits = [0, 1]
length = 2
target = 1
Output = 2`}],e=[{args:[[0,1],2,1],want:2},{args:[[0,1,2],4,2],want:10}],s={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,s as default,n as descriptionMarkdown,t as solutions};
