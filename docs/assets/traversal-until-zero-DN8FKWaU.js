const n=`While both nonnegative numbers are positive, subtract the smaller from the larger. Return the number of operations.

**Examples**

\`\`\`text
num1 = 3
num2 = 2
Output = 3
\`\`\`

\`\`\`text
num1 = 0
num2 = 5
Output = 0
\`\`\``,e=[{title:"Count reductions until either number is zero",intuition:"Checking both values before each operation handles an initially zero value and prevents a subtraction that makes no progress.",approach:"Repeat one subtraction while both numbers are positive and count each completed subtraction.",hints:["How many operations run when a number is already zero?"],code:`function countOperations(num1, num2) {
    let count = 0;
    while (num1 > 0 && num2 > 0) {
        if (num1 >= num2) num1 -= num2;
        else num2 -= num1;
        count++;
    }
    return count;
}`,pythonCode:`class Solution:
    def countOperations(self, num1, num2):
        count = 0
        while num1 > 0 and num2 > 0:
            if num1 >= num2:
                num1 -= num2
            else:
                num2 -= num1
            count += 1
        return count`,englishPseudocode:{javascript:`FUNCTION count reductions until either number is zero
    Start the step count at zero
    While both numbers are positive
        Subtract the smaller from the larger, choosing the first on a tie
        Count one operation
    Return the count when either number is zero`,python:`FUNCTION count reductions until either number is zero
    Start the step count at zero
    While both numbers are positive
        Subtract the smaller from the larger, choosing the first on a tie
        Count one operation
    Return the count when either number is zero`},explanation:"At each step the sum of the two nonnegative numbers decreases. The process ends when one number reaches zero, including when it was zero initially.",walkthrough:"(3,2) becomes (1,2) after one subtraction, then (1,1) after two, then (0,1) after three. Stop and return 3.",pythonWalkthrough:"(3,2) becomes (1,2) after one subtraction, then (1,1) after two, then (0,1) after three. Stop and return 3.",example:`num1 = 3
num2 = 2
Output = 3`,timeComplexity:"O(A + B)",spaceComplexity:"O(1)",variables:{A:"initial first number",B:"initial second number"}}],t=[{args:[3,2],want:3},{args:[0,5],want:0},{args:[4,4],want:1},{args:[5,0],want:0}],o="countOperations",r={descriptionMarkdown:n,solutions:e,cases:t,entryPoint:o};export{t as cases,r as default,n as descriptionMarkdown,o as entryPoint,e as solutions};
