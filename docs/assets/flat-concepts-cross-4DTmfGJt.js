const e=`Positions 2 through n on a number strip start unmarked. Given a prime p, list the positions to cross out as multiples of p, keeping p itself. Use n up to 100.

**Examples**

\`\`\`text
n = 10
p = 3
Output = [6, 9]
\`\`\`

\`\`\`text
n = 3
p = 3
Output = []
\`\`\``,t=[{title:"Cross out multiples of one prime",intuition:"Starting one whole prime beyond p removes only multiples that have a second factor.",hints:["When p is 3, should position 3 itself be crossed out?"],approach:"Step along the multiples beginning at twice the prime.",code:`function solve(n, p) {
    const crossed = [];
    for (let m = p + p; m <= n; m += p) crossed.push(m);
    return crossed;
}`,pythonCode:`def solve(n, p):
    return list(range(p + p, n + 1, p))`,walkthrough:`For n = 10 and p = 3, keep 3.
Cross out 6 and 9. The next position is 12, beyond the strip.
Return [6, 9].`,pythonWalkthrough:`For n = 10 and p = 3, keep 3.
Cross out 6 and 9. The next position is 12, beyond the strip.
Return [6, 9].`,explanation:"Every returned number has the prime as a proper divisor. Other primes will mark additional composites.",timeComplexity:"O(N / P + 1)",spaceComplexity:"O(K)",variables:{N:"upper limit on the strip",P:"given prime",K:"number of positions returned"},englishPseudocode:{javascript:`FUNCTION cross out multiples of one prime
    Start at two copies of the prime
    While the position is on the strip:
        Mark it and move forward by one more copy
    Return the marked positions`,python:`FUNCTION cross out multiples of one prime
    Start at two copies of the prime
    While the position is on the strip:
        Mark it and move forward by one more copy
    Return the marked positions`},example:`n = 10
p = 3
Output = [6, 9]`}],n=[{args:[10,3],want:[6,9]},{args:[3,3],want:[]},{args:[8,2],want:[4,6,8]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
