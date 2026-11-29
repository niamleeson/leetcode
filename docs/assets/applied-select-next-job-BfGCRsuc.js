const t=`A processor runs the shortest ready job next. Two ready jobs have different positive durations. Return index 0 or 1 for the one that should run first.

**Examples**

\`\`\`text
first = 8
second = 3
Output = 1
\`\`\`

\`\`\`text
first = 2
second = 9
Output = 0
\`\`\``,e=[{title:"Choose the next of two ready jobs",intuition:"When both jobs are ready, their priority depends only on how long they will occupy the processor.",approach:"If the first job is shorter, return its position. Otherwise return the second job’s position.",hints:["Compare their durations before their positions."],code:`function solve(first, second) {
    if (first < second) return 0;
    return 1;
}`,pythonCode:`def solve(first, second):
    if first < second:
        return 0
    return 1`,englishPseudocode:{javascript:`FUNCTION Choose the next of two ready jobs with first, second
    If the first job is shorter, return its position.
    Otherwise return the second job’s position.`,python:`FUNCTION Choose the next of two ready jobs with first, second
    If the first job is shorter, return its position.
    Otherwise return the second job’s position.`},walkthrough:`1. Both jobs can start now.
2. The second job takes 3 units versus 8 for the first. Return 1.`,pythonWalkthrough:`1. Both jobs can start now.
2. The second job takes 3 units versus 8 for the first. Return 1.`,explanation:"Taking the shortest ready job models one event selection used in CPU scheduling.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 8
second = 3
Output = 1`}],o=[{args:[8,3],want:1},{args:[2,9],want:0}],s={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,s as default,t as descriptionMarkdown,e as solutions};
