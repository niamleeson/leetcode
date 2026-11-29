const e="Given a positive integer n, return its distinct prime factors in ascending order. Return an empty list for one.\n\n**Examples**\n\n```text\nn = 60\nOutput = [2, 3, 5]\n```\n\n```text\nn = 1\nOutput = []\n```\n\n```text\nn = 13\nOutput = [13]\n```",n=[{title:"List distinct prime factors",intuition:"After removing every copy of smaller factors, a new divisor must be prime. A remaining number without a divisor up to its square root is prime too.",approach:"Try divisors in increasing order and strip out every copy whenever one divides the remaining number.",hints:["Does sharing two copies of the same prime create a different connection?"],code:`function solve(n) {
    const factors = [];
    for (let d = 2; d * d <= n; d++) {
        if (n % d !== 0) continue;
        factors.push(d);
        while (n % d === 0) n /= d;
    }
    if (n > 1) factors.push(n);
    return factors;
}`,pythonCode:`def solve(n):
    factors = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors`,englishPseudocode:{javascript:`FUNCTION list distinct prime factors
    Try each divisor starting at two while its square does not exceed the remainder
        When it divides the remainder, record it once and divide out all copies
    If a remainder greater than one survives, record it as the last prime
    Return the distinct factors`,python:`FUNCTION list distinct prime factors
    Try each divisor starting at two while its square does not exceed the remainder
        When it divides the remainder, record it once and divide out all copies
    If a remainder greater than one survives, record it as the last prime
    Return the distinct factors`},walkthrough:`Start with 60.
Record 2 and divide twice to reach 15.
Record 3 and divide once to reach 5.
No smaller divisor can remain, so append 5.
Return [2,3,5].`,pythonWalkthrough:`Start with 60.
Record 2 and divide twice to reach 15.
Record 3 and divide once to reach 5.
No smaller divisor can remain, so append 5.
Return [2,3,5].`,explanation:"Two numbers share a divisor greater than one exactly when their distinct prime-factor lists intersect.",timeComplexity:"O(√N)",spaceComplexity:"O(F)",variables:{N:"original number",F:"number of distinct prime factors returned"},example:`n = 60
Output = [2, 3, 5]`}],t=[{args:[60],want:[2,3,5]},{args:[1],want:[]},{args:[13],want:[13]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
