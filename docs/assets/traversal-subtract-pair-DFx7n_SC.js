const e=`Both a and b are positive. Perform exactly one step: subtract the smaller from the larger. On a tie subtract b from a. Return both new values.

**Examples**

\`\`\`text
a = 3
b = 8
Output = [3, 5]
\`\`\`

\`\`\`text
a = 5
b = 5
Output = [0, 5]
\`\`\``,t=[{title:"Update the larger of two numbers",intuition:"Only the larger number changes. A tie makes one side zero in a single operation.",approach:"Compare the two values, change the larger one, then return the pair in its original order.",hints:["What should happen to the other number during a step?"],code:`function solve(a, b) {
    if (a >= b) a -= b;
    else b -= a;
    return [a, b];
}`,pythonCode:`def solve(a, b):
    if a >= b:
        a -= b
    else:
        b -= a
    return [a, b]`,englishPseudocode:{javascript:`FUNCTION update the larger of two numbers
    If the first value is at least as large, reduce it by the second
    Otherwise reduce the second value by the first
    Return the updated pair`,python:`FUNCTION update the larger of two numbers
    If the first value is at least as large, reduce it by the second
    Otherwise reduce the second value by the first
    Return the updated pair`},explanation:"The smaller value still participates in the next step. When the values tie, subtracting the second from the first leaves zero in the first slot.",walkthrough:"Start at (3,8). Since 8 is larger, subtract 3 from 8 and keep the first 3. Return [3,5].",pythonWalkthrough:"Start at (3,8). Since 8 is larger, subtract 3 from 8 and keep the first 3. Return [3,5].",example:`a = 3
b = 8
Output = [3, 5]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a=[{args:[3,8],want:[3,5]},{args:[5,5],want:[0,5]},{args:[8,2],want:[6,2]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
