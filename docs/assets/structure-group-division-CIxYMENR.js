const e=`Given positive integer a and integers b and c greater than one, choose between (a/b)/c and a/(b/c). Return the winning expression as a string with the numbers substituted.

**Examples**

\`\`\`text
a = 12
b = 6
c = 2
Output = "12/(6/2)"
\`\`\`

\`\`\`text
a = 8
b = 4
c = 2
Output = "8/(4/2)"
\`\`\``,t=[{title:"Group three divisors to maximize the result",intuition:"Moving the last division into the denominator makes the denominator smaller.",hints:["What happens to the share when you divide b by c before dividing a?"],approach:"Put b divided by c together as the denominator.",explanation:"The left grouping divides by the product of b and c. The right grouping divides by their quotient.",code:`function solve(a, b, c) {
    return a + "/(" + b + "/" + c + ")";
}`,pythonCode:`def solve(a, b, c):
    return f"{a}/({b}/{c})"`,englishPseudocode:{javascript:`FUNCTION group three divisors to maximize the result
    Keep the first number as the numerator.
    Use the quotient of the remaining two numbers as its denominator.
    Return that grouping as an expression.`,python:`FUNCTION group three divisors to maximize the result
    Keep the first number as the numerator.
    Use the quotient of the remaining two numbers as its denominator.
    Return that grouping as an expression.`},walkthrough:`Left grouping gives (12/6)/2 = 1.
Right grouping makes the denominator 6/2 = 3, giving 12/3 = 4.
Return "12/(6/2)".`,pythonWalkthrough:`Left grouping gives (12/6)/2 = 1.
Right grouping makes the denominator 6/2 = 3, giving 12/3 = 4.
Return "12/(6/2)".`,timeComplexity:"O(D)",spaceComplexity:"O(D)",variables:{D:"Total number of digits needed to write the expression."},example:`a = 12
b = 6
c = 2
Output = "12/(6/2)"`}],n=[{args:[12,6,2],want:"12/(6/2)"},{args:[8,4,2],want:"8/(4/2)"}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
