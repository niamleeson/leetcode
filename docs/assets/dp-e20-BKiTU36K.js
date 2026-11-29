const t=`Count positive integers from 8 through 32 that contain a zero in their usual spelling. Subtract the count through 7 from the count through 32.

Use positive inclusive endpoints below one billion.

**Examples**

\`\`\`text
low = 8
high = 32
Output = 3
\`\`\`

\`\`\`text
low = 100
high = 102
Output = 3
\`\`\``,n=[{title:"Count a digit property in a range",intuition:"Count through each endpoint using the same bounded-prefix rule. Leading padding must never qualify as a zero in the number.",approach:"Count valid spellings through each endpoint using flags for a tight prefix, a started number, and a real zero.",hints:["How could you reuse a count that starts at one for a range starting at eight?"],code:`function solve(low, high) {
    function through(limit) {
        if (limit < 1) {
            return 0;
        }
        let digits = String(limit);
        const countMemo = new Map();
        function count(i, tight, started, found) {
            const key = JSON.stringify([i, tight, started, found]);
            if (countMemo.has(key)) return countMemo.get(key);
            if (i === digits.length) {
                const answer = Number(started && found);
                countMemo.set(key, answer);
                return answer;
            }
            let cap = (tight ? Number(digits[i]) : 9);
            let ways = 0;
            for (let digit = 0; digit < cap + 1; digit++) {
                ways += count(i + 1, tight && (digit === cap), started || (digit !== 0), found || (started && (digit === 0)));
            }
            const answer = ways;
            countMemo.set(key, answer);
            return answer;
        }
        return count(0, true, false, false);
    }
    return through(high) - through(low - 1);
}`,pythonCode:`from functools import cache

def solve(low, high):
    def through(limit):
        if limit < 1:
            return 0
        digits = str(limit)
        @cache
        def count(i, tight, started, found):
            if i == len(digits):
                return int(started and found)
            cap = int(digits[i]) if tight else 9
            ways = 0
            for digit in range(cap + 1):
                ways += count(i + 1, tight and digit == cap, started or digit != 0, found or (started and digit == 0))
            return ways
        return count(0, True, False, False)
    return through(high) - through(low - 1)`,englishPseudocode:{javascript:`FUNCTION count positive numbers containing zero in a range
    Count qualifying spellings up through a limit
        At each position try every digit the bound permits
        Track whether the number has begun and whether a real zero has appeared
        At the end count only positive numbers with a real zero
        Reuse results for identical states
    Subtract the count below the lower endpoint from the count through the upper endpoint`,python:`FUNCTION count positive numbers containing zero in a range
    Count qualifying spellings up through a limit
        At each position try every digit the bound permits
        Track whether the number has begun and whether a real zero has appeared
        At the end count only positive numbers with a real zero
        Reuse results for identical states
    Subtract the count below the lower endpoint from the count through the upper endpoint`},walkthrough:`Through 32, padded one-digit numbers contribute none.
10, 20 and 30 each contain a real zero.
Through 7 the count is zero.
Return 3.`,pythonWalkthrough:`Through 32, padded one-digit numbers contribute none.
10, 20 and 30 each contain a real zero.
Through 7 the count is zero.
Return 3.`,explanation:"The digit states distinguish true zeros from padding and subtraction removes every qualifying number below the requested interval.",timeComplexity:"O(10 × L)",spaceComplexity:"O(L)",variables:{L:"Number of digits in the upper endpoint."},example:`low = 8
high = 32
Output = 3`}],e=[{args:[8,32],want:3},{args:[100,102],want:3}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
