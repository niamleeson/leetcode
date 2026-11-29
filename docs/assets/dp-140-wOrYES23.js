const t=`Apply the same suffix-counting method to “111”. Return three tokenizations.

Every character is a digit from 1 through 9. The empty continuation contributes one decoding.

**Examples**

\`\`\`text
digits = "111"
Output = 3
\`\`\`

\`\`\`text
digits = "27"
Output = 1
\`\`\`

\`\`\`text
digits = "12"
Output = 2
\`\`\``,i=[{title:"Count decodings without zero",intuition:"In this exercise every digit is from 1 through 9. A single digit always fits and a legal pair opens a separate branch two positions ahead.",approach:"Compute suffix counts backward, always taking the single digit and adding the pair’s continuations when its numeric value fits.",hints:["A two-digit token and a one-digit token leave different suffixes."],code:`function solve(digits) {
    let n = digits.length;
    let ways = Array(n + 1).fill(0);
    ways[n] = 1;
    for (let i = n - 1; i > -1; i--) {
        ways[i] = ways[i + 1];
        if (i + 1 < n && Number(digits.slice(i, i + 2)) <= 26) {
            ways[i] += ways[i + 2];
        }
    }
    return ways[0];
}`,pythonCode:`def solve(digits):
    n = len(digits)
    ways = [0] * (n + 1)
    ways[n] = 1
    for i in range(n - 1, -1, -1):
        ways[i] = ways[i+1]
        if i + 1 < n and int(digits[i:i+2]) <= 26:
            ways[i] += ways[i+2]
    return ways[0]`,englishPseudocode:{javascript:`FUNCTION count decodings of digits one through nine
    Count the empty suffix as one completed decoding
    Visit starting digits backward:
        Count decodings after using the single digit
        If a legal two-digit code fits, also count decodings after the pair
    Return the count at the first digit`,python:`FUNCTION count decodings of digits one through nine
    Count the empty suffix as one completed decoding
    Visit starting digits backward:
        Count decodings after using the single digit
        If a legal two-digit code fits, also count decodings after the pair
    Return the count at the first digit`},walkthrough:`1. For 111 the empty suffix has count 1.
2. At the last 1, taking one digit gives count 1.
3. At the middle 1, one digit gives 1 way and pair 11 gives 1, totaling 2.
4. At the first 1, one digit gives 2 ways and pair 11 gives 1. Return 3.`,pythonWalkthrough:`1. For 111 the empty suffix has count 1.
2. At the last 1, taking one digit gives count 1.
3. At the middle 1, one digit gives 1 way and pair 11 gives 1, totaling 2.
4. At the first 1, one digit gives 2 ways and pair 11 gives 1. Return 3.`,explanation:"For this exercise every digit is nonzero. The next lesson changes the legality of starting with a zero while retaining the same suffix counts.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of digits."},example:`digits = "111"
Output = 3`}],n=[{args:["111"],want:3},{args:["27"],want:1},{args:["12"],want:2}],e={descriptionMarkdown:t,solutions:i,cases:n};export{n as cases,e as default,t as descriptionMarkdown,i as solutions};
