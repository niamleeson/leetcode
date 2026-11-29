const e=`Given a positive integer n and a known prime p, divide out every factor p and return what remains.

**Examples**

\`\`\`text
n = 60
p = 2
Output = 15
\`\`\`

\`\`\`text
n = 7
p = 2
Output = 7
\`\`\`

\`\`\`text
n = 8
p = 2
Output = 1
\`\`\``,n=[{title:"Remove every copy of one prime",intuition:"A prime matters once for connectivity. Removing all its copies prevents counting the same shared factor again.",approach:"Keep dividing by the known prime while the division is exact. Return the remainder once no copy is left.",hints:["After removing one copy, could the same prime divide the remainder?"],code:`function solve(n, p) {
    while (n % p === 0) {
        n = Math.floor(n / p);
    }
    return n;
}`,pythonCode:`def solve(n, p):
    while n % p == 0:
        n = n // p
    return n`,englishPseudocode:{javascript:`FUNCTION remove every copy of one prime
    While the prime divides the current number evenly:
        Remove one copy by dividing by the prime
    Return the leftover number`,python:`FUNCTION remove every copy of one prime
    While the prime divides the current number evenly:
        Remove one copy by dividing by the prime
    Return the leftover number`},walkthrough:`Start with 60 and prime 2. One division leaves 30.
A second leaves 15. Since 15 is odd, stop.
Return 15.`,pythonWalkthrough:`Start with 60 and prime 2. One division leaves 30.
A second leaves 15. Since 15 is odd, stop.
Return 15.`,explanation:"Each division removes exactly one occurrence of the known factor. Positive input ensures the loop ends.",timeComplexity:"O(1 + log N)",spaceComplexity:"O(1)",variables:{N:"Original input value; each successful division at least halves it."},example:`n = 60
p = 2
Output = 15`}],t=[{args:[60,2],want:15},{args:[7,2],want:7},{args:[8,2],want:1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
