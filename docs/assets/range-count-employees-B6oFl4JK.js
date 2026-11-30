const e=`Given the hours of each employee, count how many employees worked at least target hours.

**Examples**

\`\`\`text
hours = [0, 1, 2, 3, 4]
target = 2
Output = 3
\`\`\`

\`\`\`text
hours = [5, 1, 4, 2, 2]
target = 6
Output = 0
\`\`\``,t=[{title:"Count each qualifying employee",intuition:"Start with no employees counted and repeat the one-shift update for every employee.",hints:["Which two different employees count if both worked exactly the target number of hours?"],approach:"Visit each hour value once, incrementing for every qualifying shift.",code:`var numberOfEmployeesWhoMetTarget = function(hours, target) {
    let count = 0;
    for (const h of hours) {
        if (h >= target) {
            count += 1;
        }
    }
    return count;
};`,pythonCode:`class Solution:
    def numberOfEmployeesWhoMetTarget(self, hours, target):
        count = 0
        for h in hours:
            if h >= target:
                count += 1
        return count`,englishPseudocode:{javascript:`FUNCTION count employees who meet the target
    Start a count at zero
    For each employee’s hours:
        If the hours reach the target:
            Count that employee
    Return the final count`,python:`FUNCTION count employees who meet the target
    Start a count at zero
    For each employee’s hours:
        If the hours reach the target:
            Count that employee
    Return the final count`},walkthrough:`For hours [0, 1, 2, 3, 4] with target 2:
0 falls short, count 0.
1 falls short, count 0.
2 meets the goal, count 1.
3 exceeds it, count 2.
4 exceeds it, count 3. Return 3.`,pythonWalkthrough:`For hours [0, 1, 2, 3, 4] with target 2:
0 falls short, count 0.
1 falls short, count 0.
2 meets the goal, count 1.
3 exceeds it, count 2.
4 exceeds it, count 3. Return 3.`,explanation:"Every employee is visited once; two employees with the same hours are counted separately.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of employees"},example:`hours = [0, 1, 2, 3, 4]
target = 2
Output = 3`}],n=[{args:[[0,1,2,3,4],2],want:3},{args:[[5,1,4,2,2],6],want:0},{args:[[5,5],5],want:2}],o="numberOfEmployeesWhoMetTarget",r={descriptionMarkdown:e,solutions:t,cases:n,entryPoint:o};export{n as cases,r as default,e as descriptionMarkdown,o as entryPoint,t as solutions};
