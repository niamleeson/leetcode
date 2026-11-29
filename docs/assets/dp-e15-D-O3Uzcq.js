const t=`With the same digits, count two-position strings whose digits sum to 2. Include leading zeroes here.

**Examples**

\`\`\`text
digits = [0, 1, 2]
target = 2
Output = 3
\`\`\`

\`\`\`text
digits = [0, 1]
target = 3
Output = 0
\`\`\``,n=[{title:"Complete two digits",intuition:"Each ordered pair fills the two positions exactly once, including a leading zero.",approach:"Try all ordered pairs of allowed digits and count pairs with the required sum.",hints:["Does reversing a pair always give the same string?"],code:`function solve(digits, target) {
    let count = 0;
    for (const first of digits) {
        for (const last of digits) {
            if ((first + last) === target) {
                count += 1;
            }
        }
    }
    return count;
}`,pythonCode:`def solve(digits, target):
    count = 0
    for first in digits:
        for last in digits:
            if first + last == target:
                count += 1
    return count`,englishPseudocode:{javascript:`FUNCTION count two-digit strings with a chosen sum
    Try every allowed first digit
        Try every allowed last digit
            Count the pair when it reaches the target
    Return the count`,python:`FUNCTION count two-digit strings with a chosen sum
    Try every allowed first digit
        Try every allowed last digit
            Count the pair when it reaches the target
    Return the count`},walkthrough:`For a first digit of 0 only 2 finishes the sum.
Starting with 1 needs 1.
Starting with 2 needs 0.
Return 3.`,pythonWalkthrough:`For a first digit of 0 only 2 finishes the sum.
Starting with 1 needs 1.
Starting with 2 needs 0.
Return 3.`,explanation:"A digit belongs to a specific position. Both 02 and 20 count toward a digit sum of two.",timeComplexity:"O(D²)",spaceComplexity:"O(1)",variables:{D:"Number of allowed digits."},example:`digits = [0, 1, 2]
target = 2
Output = 3`}],i=[{args:[[0,1,2],2],want:3},{args:[[0,1],3],want:0}],e={descriptionMarkdown:t,solutions:n,cases:i};export{i as cases,e as default,t as descriptionMarkdown,n as solutions};
