const e=`Return the base digits of n, most significant first, as numbers. Use base 2 through 10 and nonnegative n below 10,000. Represent zero with [0].

**Examples**

\`\`\`text
n = 14
base = 3
Output = [1, 1, 2]
\`\`\`

\`\`\`text
n = 0
base = 2
Output = [0]
\`\`\``,n=[{title:"Write the digits in another base",intuition:"Each remainder gives the next digit from the right. Removing that digit exposes the rest of the number.",approach:"Write down each remainder while dividing out whole groups. Reverse the digits at the end.",hints:["In which order do the digits come out?"],code:`function solve(n, base) {
    if (n === 0) return [0];
    const digits = [];
    while (n > 0) {
        digits.push(n % base);
        n = Math.floor(n / base);
    }
    return digits.reverse();
}`,pythonCode:`def solve(n, base):
    if n == 0:
        return [0]
    digits = []
    while n > 0:
        digits.append(n % base)
        n //= base
    digits.reverse()
    return digits`,englishPseudocode:{javascript:`FUNCTION write the digits in another base
    For zero, return a single zero digit
    While any units remain:
        Record the last digit in this base
        Keep only the complete groups for the next place
    Reverse the recorded digits so the largest place comes first`,python:`FUNCTION write the digits in another base
    For zero, return a single zero digit
    While any units remain:
        Record the last digit in this base
        Keep only the complete groups for the next place
    Reverse the recorded digits so the largest place comes first`},walkthrough:`For 14 in base 3, record 2 and keep 4 groups.
From 4 record 1 and keep 1 group. From 1 record 1 and keep 0.
The digits arrived as [2, 1, 1]. Return [1, 1, 2].`,pythonWalkthrough:`For 14 in base 3, record 2 and keep 4 groups.
From 4 record 1 and keep 1 group. From 1 record 1 and keep 0.
The digits arrived as [2, 1, 1]. Return [1, 1, 2].`,explanation:"The first remainder belongs in the units place. Inserting it at the right end of the final number restores the original value.",timeComplexity:"O(D)",spaceComplexity:"O(D)",variables:{D:"number of digits in the requested base, including output"},example:`n = 14
base = 3
Output = [1, 1, 2]`}],t=[{args:[14,3],want:[1,1,2]},{args:[0,2],want:[0]},{args:[8,2],want:[1,0,0,0]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
