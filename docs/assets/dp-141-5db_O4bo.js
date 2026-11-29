const n=`Decide which next tokens are legal for “10”, “06”, and “100”, then solve any short digit string. Their counts are one, zero, and zero.

digits is a decimal digit string. A token cannot start with zero. The empty continuation counts once.

**Examples**

\`\`\`text
digits = "10"
Output = 1
\`\`\`

\`\`\`text
digits = "06"
Output = 0
\`\`\`

\`\`\`text
digits = "100"
Output = 0
\`\`\``,t=[{title:"Decode ways with zeros",intuition:"A zero can finish codes 10 or 20 but cannot begin a token. Its suffix count stays zero even when an earlier two-digit token can jump over it.",approach:"Give any suffix beginning with zero no decodings, then apply the earlier single-digit and pair choices to other suffixes.",hints:["A zero can follow a leading one or two, but can it begin a token?"],code:`function solve(digits) {
    let n = digits.length;
    let ways = Array(n + 1).fill(0);
    ways[n] = 1;
    for (let i = n - 1; i > -1; i--) {
        if (digits[i] === "0") {
            continue;
        }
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
        if digits[i] == "0":
            continue
        ways[i] = ways[i+1]
        if i + 1 < n and int(digits[i:i+2]) <= 26:
            ways[i] += ways[i+2]
    return ways[0]`,englishPseudocode:{javascript:`FUNCTION count legal decodings including zero digits
    Give the empty suffix one completion
    Visit starting digits backward:
        If the digit is zero, keep zero ways from this start
        Otherwise count all continuations after the single digit
        If a pair fits within the code range, also count continuations after the pair
    Return the first count`,python:`FUNCTION count legal decodings including zero digits
    Give the empty suffix one completion
    Visit starting digits backward:
        If the digit is zero, keep zero ways from this start
        Otherwise count all continuations after the single digit
        If a pair fits within the code range, also count continuations after the pair
    Return the first count`},walkthrough:`1. At the end of 10 the empty continuation counts once.
2. At index 1 the digit 0 cannot stand alone, so its count is 0.
3. At index 0, taking 1 alone leads to 0 ways. Taking 10 leads to one completed decoding.
4. Return 1.`,pythonWalkthrough:`1. At the end of 10 the empty continuation counts once.
2. At index 1 the digit 0 cannot stand alone, so its count is 0.
3. At index 0, taking 1 alone leads to 0 ways. Taking 10 leads to one completed decoding.
4. Return 1.`,explanation:"A legal pair can step across a zero even though a separate decoding beginning at that very zero is impossible.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of digits."},example:`digits = "10"
Output = 1`}],i=[{args:["10"],want:1},{args:["06"],want:0},{args:["100"],want:0},{args:["226"],want:3}],e={descriptionMarkdown:n,solutions:t,cases:i};export{i as cases,e as default,n as descriptionMarkdown,t as solutions};
