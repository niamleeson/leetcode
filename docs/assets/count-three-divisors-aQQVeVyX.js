const t=`Write solve(limit, a, b, c). Count the positive integers through limit divisible by at least one of the three divisors. Inputs are positive integers at most 100,000. Divisors may coincide.

**Examples**

\`\`\`text
limit = 12
a = 2
b = 3
c = 4
Output = 8
\`\`\`

\`\`\`text
limit = 20
a = 5
b = 5
c = 5
Output = 4
\`\`\``,e={question:"How many times does a number divisible by all three divisors contribute after adding three individual counts and subtracting all three pair counts?",answer:"It contributes 3 − 3 = 0. Add the count of common multiples of all three once to restore its contribution to one."},n=[{title:"Restore the triple intersection",intuition:"Two lists require one correction. With three lists, count the contribution of a single number to see how the pairwise corrections interact.",approach:"Find the periods shared by each pair. The common period of the first pair and the last divisor covers all three. Add single counts, subtract pair counts and restore the triple count.",hints:["Trace a number in just two lists, then a number in all three.","Use the least common multiple of two periods to form their intersection."],code:`function solve(limit, a, b, c) {
    function lcm(x, y) {
        let first = x;
        let second = y;
        while (second !== 0) {
            const remainder = first % second;
            first = second;
            second = remainder;
        }
        return (x / first) * y;
    }
    const count = d => Math.floor(limit / d);
    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    return count(a) + count(b) + count(c)
        - count(ab) - count(ac) - count(bc)
        + count(lcm(ab, c));
}`,pythonCode:`def solve(limit, a, b, c):
    from math import lcm
    singles = limit // a + limit // b + limit // c
    pairs = limit // lcm(a, b) + limit // lcm(a, c) + limit // lcm(b, c)
    return singles - pairs + limit // lcm(a, b, c)`,englishPseudocode:{javascript:`FUNCTION count through a limit
    Add the three counts of multiples
    For each pair subtract the count of multiples of its least common multiple
    Add back the count of multiples shared by all three
    Return the total`,python:`FUNCTION count through a limit
    Add the three counts of multiples
    For each pair subtract the count of multiples of its least common multiple
    Add back the count of multiples shared by all three
    Return the total`},walkthrough:`1. Through 12, the single counts for 2, 3 and 4 are 6, 4 and 3. Their sum is 13.
2. The three pair periods are 6, 4 and 12, contributing 2 + 3 + 1 = 6. Subtract to reach 7.
3. All three divide 12. Restore its count to reach 8.`,pythonWalkthrough:`1. Through 12, the single counts for 2, 3 and 4 are 6, 4 and 3. Their sum is 13.
2. The three pair periods are 6, 4 and 12, contributing 2 + 3 + 1 = 6. Subtract to reach 7.
3. All three divide 12. Restore its count to reach 8.`,explanation:"The contribution is one for a number appearing in one list, 2 − 1 for two lists and 3 − 3 + 1 for all three. Each case gives one. In the daily problem larger divisors can cause their product to exceed the safe integer range in JavaScript. Use BigInt there.",timeComplexity:"O(log(m + 1))",spaceComplexity:"O(1)",variables:{m:"largest divisor"},example:`limit = 12
a = 2
b = 3
c = 4
Output = 8`}],i=[{args:[12,2,3,4],want:8},{args:[20,5,5,5],want:4},{args:[29,2,3,5],want:21},{args:[30,2,3,5],want:22},{args:[1,2,3,4],want:0},{args:[15,1,2,3],want:15}],o={descriptionMarkdown:t,designCheck:e,solutions:n,cases:i};export{i as cases,o as default,t as descriptionMarkdown,e as designCheck,n as solutions};
