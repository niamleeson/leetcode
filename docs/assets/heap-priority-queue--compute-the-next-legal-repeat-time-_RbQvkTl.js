const e=`A task was just executed at integer time t and must have at least gap full time slots between identical tasks. Return the earliest time it may run again.

**Examples**

\`\`\`text
t = 2
gap = 2
Output = 5
\`\`\`

\`\`\`text
t = 7
gap = 0
Output = 8
\`\`\``,t=[{title:"Compute the next legal repeat time",intuition:"The cooldown counts positions strictly between two executions.",approach:"Move past the entire cooldown interval and choose its next slot.",hints:["List the forbidden positions after the first execution."],code:`function solve(t, gap) {
    return (t + gap) + 1;
}`,pythonCode:`def solve(t, gap):
    return t + gap + 1`,englishPseudocode:{javascript:`FUNCTION find the next legal execution
    Skip all required intervening slots
    Move one more slot to the next permissible execution
    Return that time`,python:`FUNCTION find the next legal execution
    Skip all required intervening slots
    Move one more slot to the next permissible execution
    Return that time`},walkthrough:`1. Task A runs at time 2 with gap 2.
2. Slots 3 and 4 must contain something else or remain idle.
3. The next A may run at time 5.`,pythonWalkthrough:`1. Task A runs at time 2 with gap 2.
2. Slots 3 and 4 must contain something else or remain idle.
3. The next A may run at time 5.`,explanation:"A scheduling heap contains eligible tasks, while a release-time queue can hold tasks whose cooldowns are still running.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`t = 2
gap = 2
Output = 5`}],n=[{args:[2,2],want:5},{args:[7,0],want:8}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
