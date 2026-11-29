const e="Return the primes from 2 through n in ascending order. Use 0 through 100. Apply the one-prime crossing rule to each surviving label.\n\n**Examples**\n\n```text\nn = 7\nOutput = [2, 3, 5, 7]\n```\n\n```text\nn = 1\nOutput = []\n```",n=[{title:"Sieve the primes on a small strip",intuition:"The smallest prime factor of a composite is encountered before the composite itself.",hints:["Why can a label that was already crossed out be skipped?"],approach:"Use one flag per label and apply the crossing rule only for labels still standing.",code:`function solve(n) {
    const crossed = Array(n + 1).fill(false);
    const primes = [];
    for (let p = 2; p <= n; p++) {
        if (crossed[p]) continue;
        primes.push(p);
        for (let m = p + p; m <= n; m += p) crossed[m] = true;
    }
    return primes;
}`,pythonCode:`def solve(n):
    crossed = [False] * (n + 1)
    primes = []
    for p in range(2, n + 1):
        if crossed[p]:
            continue
        primes.append(p)
        for m in range(p + p, n + 1, p):
            crossed[m] = True
    return primes`,walkthrough:`For n = 7, keep 2 and cross out 4 and 6.
Keep 3 and cross out 6 again. Skip 4. Keep 5. Skip 6. Keep 7.
Return [2, 3, 5, 7].`,pythonWalkthrough:`For n = 7, keep 2 and cross out 4 and 6.
Keep 3 and cross out 6 again. Skip 4. Keep 5. Skip 6. Keep 7.
Return [2, 3, 5, 7].`,explanation:"A composite eventually gets marked by its smallest prime factor. A prime has no smaller factor that could mark it.",timeComplexity:"O(N log log N)",spaceComplexity:"O(N)",variables:{N:"upper limit of the strip (asymptotic bound for large N)"},englishPseudocode:{javascript:`FUNCTION sieve the primes on a small strip
    Visit the strip from two upwards
        Skip a label that was already crossed out
        Otherwise keep it as prime and cross out its larger multiples
    Return the primes in visit order`,python:`FUNCTION sieve the primes on a small strip
    Visit the strip from two upwards
        Skip a label that was already crossed out
        Otherwise keep it as prime and cross out its larger multiples
    Return the primes in visit order`},example:`n = 7
Output = [2, 3, 5, 7]`}],s=[{args:[7],want:[2,3,5,7]},{args:[1],want:[]},{args:[9],want:[2,3,5,7]}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
