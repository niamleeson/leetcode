const e="Write solve(factors). There are n types and every factor is between 1 and n. Return how many other types each factor divides, in the original order. Scale to n = 100,000 by avoiding a scan of all other types for every buyer.\n\n**Examples**\n\n```text\nfactors = [2, 4, 2, 3]\nOutput = [2, 0, 2, 0]\n```\n\n```text\nfactors = [1, 1, 1]\nOutput = [2, 2, 2]\n```",t={question:"If 30,000 types have factor 2, how many different lists of multiple values must you visit for those buyers?",answer:"Just one. Add the frequencies at 2, 4, 6 and so on. Each buyer subtracts one for itself, leaving the other buyers with the same factor eligible."},n=[{title:"Share the count across equal factors",intuition:"Equal factors have equal reward counts. You can work once per divisor, using frequencies to count duplicate types together.",approach:"Record the frequency of each factor. For each divisor, step through its positive multiples and add their frequencies. Look up each buyer’s total and subtract one.",hints:["The factor bound tells you how many frequency slots you need.","When counting for 3, visit 3, 6, 9 and so on."],code:`function solve(factors) {
    const n = factors.length;
    const frequency = Array(n + 1).fill(0);
    for (const factor of factors) frequency[factor]++;

    const totals = Array(n + 1).fill(0);
    for (let divisor = 1; divisor <= n; divisor++) {
        for (let multiple = divisor; multiple <= n; multiple += divisor) {
            totals[divisor] += frequency[multiple];
        }
    }
    return factors.map(factor => totals[factor] - 1);
}`,pythonCode:`def solve(factors):
    n = len(factors)
    frequency = [0] * (n + 1)
    for factor in factors:
        frequency[factor] += 1

    totals = [0] * (n + 1)
    for divisor in range(1, n + 1):
        for multiple in range(divisor, n + 1, divisor):
            totals[divisor] += frequency[multiple]
    return [totals[factor] - 1 for factor in factors]`,englishPseudocode:{javascript:`FUNCTION count rewards by multiples
    Count occurrences of each factor
    For every possible divisor
        Walk its multiples through the number of types
        Add the frequency at each multiple
    For every input factor return its total minus one`,python:`FUNCTION count rewards by multiples
    Count occurrences of each factor
    For every possible divisor
        Walk its multiples through the number of types
        Add the frequency at each multiple
    For every input factor return its total minus one`},walkthrough:`1. Frequencies at factors 1 through 4 are [0, 2, 1, 1].
2. Divisor 2 visits 2 and 4. Their counts sum to 3. Each of the two buyers with factor 2 can earn 2 rewards.
3. Divisors 3 and 4 only find themselves. In input order the counts are [2, 0, 2, 0].`,pythonWalkthrough:`1. Frequencies at factors 1 through 4 are [0, 2, 1, 1].
2. Divisor 2 visits 2 and 4. Their counts sum to 3. Each of the two buyers with factor 2 can earn 2 rewards.
3. Divisors 3 and 4 only find themselves. In input order the counts are [2, 0, 2, 0].`,explanation:"The loop for divisor d makes floor(n / d) visits. Summing n, n/2, n/3 and so on gives O(n log n) total visits. Subtracting one removes the current index even when other entries have the same factor.",timeComplexity:"O(n log n)",spaceComplexity:"O(n)",variables:{n:"number of types and the upper bound on factors"},example:`factors = [2, 4, 2, 3]
Output = [2, 0, 2, 0]`}],o=[{args:[[2,4,2,3]],want:[2,0,2,0]},{args:[[1,1,1]],want:[2,2,2]},{args:[[1]],want:[0]},{args:[[3,1,1,4,2]],want:[0,4,4,0,1]},{args:[[2,4,4,2,6,6]],want:[5,1,1,5,1,1]}],r={descriptionMarkdown:e,designCheck:t,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as designCheck,n as solutions};
