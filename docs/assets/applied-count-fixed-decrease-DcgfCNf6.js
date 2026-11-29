const t=`A bowl begins with start tokens. Each step removes exactly one token. Given a target between zero and start inclusive, return the number of steps required to stop at the target.

**Examples**

\`\`\`text
start = 7
target = 1
Output = 6
\`\`\`

\`\`\`text
start = 3
target = 3
Output = 0
\`\`\``,e=[{title:"Count steps that remove one token each",intuition:"Each missing token corresponds to exactly one completed step.",approach:"Count the tokens that must disappear to move from the starting stock to the target. Return that count as the number of steps.",hints:["How far apart are the starting and ending amounts?"],code:`function solve(start, target) {
    return start - target;
}`,pythonCode:`def solve(start, target):
    return start - target`,englishPseudocode:{javascript:`FUNCTION Count steps that remove one token each with start, target
    Count the tokens that must disappear to move from the starting stock to the target.
    Return that count as the number of steps.`,python:`FUNCTION Count steps that remove one token each with start, target
    Count the tokens that must disappear to move from the starting stock to the target.
    Return that count as the number of steps.`},walkthrough:`1. Seven tokens must fall to one.
2. Six tokens need to disappear, one per step. Return 6.`,pythonWalkthrough:`1. Seven tokens must fall to one.
2. Six tokens need to disappear, one per step. Return 6.`,explanation:"A fixed change turns counting all simulated steps into one subtraction.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 7
target = 1
Output = 6`}],n=[{args:[7,1],want:6},{args:[3,3],want:0},{args:[1,0],want:1}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
