const n="Count the steps until num is zero. Each positive even value is halved and each odd value is reduced by one.\n\n**Examples**\n\n```text\nnum = 14\nOutput = 6\n```\n\n```text\nnum = 0\nOutput = 0\n```",e=[{title:"Count one operation per visit",intuition:"You already know how to choose one update and how to count updates until a condition stops the loop.",hints:["Should a starting value of zero count as a step?"],approach:"While the number is positive, perform its prescribed update and count one step.",code:`var numberOfSteps = function(num) {
    let steps = 0;
    while (num > 0) {
        if (num % 2 === 0) {
            num = num / 2;
        } else {
            num -= 1;
        }
        steps += 1;
    }
    return steps;
};`,pythonCode:`class Solution:
    def numberOfSteps(self, num):
        steps = 0
        while num > 0:
            if num % 2 == 0:
                num //= 2
            else:
                num -= 1
            steps += 1
        return steps`,englishPseudocode:{javascript:`FUNCTION count reductions to zero
    Start a step count at zero
    While a positive number remains:
        If it is even, halve it
        Otherwise subtract one
        Count the operation just completed
    Return the count`,python:`FUNCTION count reductions to zero
    Start a step count at zero
    While a positive number remains:
        If it is even, halve it
        Otherwise subtract one
        Count the operation just completed
    Return the count`},walkthrough:`Start at 14 with 0 steps.
14 is even → 7 (step 1).
7 is odd → 6 (step 2).
6 is even → 3 (step 3).
3 is odd → 2 (step 4).
2 is even → 1 (step 5).
1 is odd → 0 (step 6). Stop and return 6.`,pythonWalkthrough:`Start at 14 with 0 steps.
14 is even → 7 (step 1).
7 is odd → 6 (step 2).
6 is even → 3 (step 3).
3 is odd → 2 (step 4).
2 is even → 1 (step 5).
1 is odd → 0 (step 6). Stop and return 6.`,explanation:"Each odd number above one becomes even after one subtraction. Each subsequent halving removes one binary digit. Zero runs no loop iterations.",timeComplexity:"O(1 + log(N + 1))",spaceComplexity:"O(1)",variables:{N:"initial number"},example:`num = 14
Output = 6`}],t=[{args:[14],want:6},{args:[0],want:0},{args:[1],want:1},{args:[8],want:4}],s="numberOfSteps",o={descriptionMarkdown:n,solutions:e,cases:t,entryPoint:s};export{t as cases,o as default,n as descriptionMarkdown,s as entryPoint,e as solutions};
