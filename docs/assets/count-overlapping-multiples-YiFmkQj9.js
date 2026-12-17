const t=`Write solve(limit, a, b). Count positive integers at most limit divisible by a or b or both. The three positive integers are at most one million. Use arithmetic to count without visiting every integer.

**Examples**

\`\`\`text
limit = 20
a = 4
b = 6
Output = 7
\`\`\`

\`\`\`text
limit = 12
a = 3
b = 3
Output = 4
\`\`\``,e={question:"Through 20 there are five multiples of 4 and three multiples of 6. Why does adding those counts give one too many?",answer:"The number 12 occurs in both lists. The least common multiple of 4 and 6 is 12, so each multiple of 12 needs one subtraction."},i=[{title:"Count multiples of either divisor",intuition:"Multiples of a divisor d are d, 2d, 3d and so on. Integer division gives their count through a limit. Two such lists overlap exactly at multiples of their least common multiple.",approach:"Compute the greatest common divisor with remainders. Divide one factor by that shared part, then multiply by the other to get the least common multiple. Add the single counts and subtract the shared count.",hints:["How many complete groups of size a fit in the limit?","Test the case a equals b. The combined count should equal one list."],code:`function solve(limit, a, b) {
    let x = a;
    let y = b;
    while (y !== 0) {
        const remainder = x % y;
        x = y;
        y = remainder;
    }
    const shared = (a / x) * b;
    return Math.floor(limit / a) + Math.floor(limit / b)
        - Math.floor(limit / shared);
}`,pythonCode:`def solve(limit, a, b):
    from math import gcd
    shared = a // gcd(a, b) * b
    return limit // a + limit // b - limit // shared`,englishPseudocode:{javascript:`FUNCTION count numbers divisible by either divisor
    Find the greatest common divisor
    Calculate the least common multiple by dividing out the shared factor first
    Add the counts of multiples of each divisor
    Subtract the count of common multiples and return the result`,python:`FUNCTION count numbers divisible by either divisor
    Find the greatest common divisor
    Calculate the least common multiple by dividing out the shared factor first
    Add the counts of multiples of each divisor
    Subtract the count of common multiples and return the result`},walkthrough:`1. For 4 and 6 the greatest common divisor is 2. The least common multiple is (4 ÷ 2) × 6 = 12.
2. Through 20, the two counts are 5 and 3. The shared count is 1.
3. Return 5 + 3 − 1 = 7. The qualifying numbers are 4, 6, 8, 12, 16, 18 and 20.`,pythonWalkthrough:`1. For 4 and 6 the greatest common divisor is 2. The least common multiple is (4 ÷ 2) × 6 = 12.
2. Through 20, the two counts are 5 and 3. The shared count is 1.
3. Return 5 + 3 − 1 = 7. The qualifying numbers are 4, 6, 8, 12, 16, 18 and 20.`,explanation:"Each qualifying integer contributes once if it belongs to only one list. An integer in both lists contributes twice and loses one count in the subtraction. The same reasoning works when one divisor divides the other.",timeComplexity:"O(log(min(a, b) + 1))",spaceComplexity:"O(1)",variables:{a:"first divisor",b:"second divisor"},example:`limit = 20
a = 4
b = 6
Output = 7`}],n=[{args:[20,4,6],want:7},{args:[12,3,3],want:4},{args:[5,6,7],want:0},{args:[12,2,6],want:6},{args:[24,4,6],want:8},{args:[999999,1,1],want:999999}],o={descriptionMarkdown:t,designCheck:e,solutions:i,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as designCheck,i as solutions};
