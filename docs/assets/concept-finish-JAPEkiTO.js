const e=`A timer is scheduled at time start and completes delay milliseconds later. In this timing model there is no scheduling overhead. Return its completion time. Times are nonnegative integers.

**Examples**

\`\`\`text
start = 7
delay = 3
Output = 10
\`\`\`

\`\`\`text
start = 4
delay = 0
Output = 4
\`\`\``,t=[{title:"When does a timer finish?",intuition:"A duration is measured from the instant the timer is scheduled.",approach:"Add the timer’s delay to the time at which it starts.",hints:["Does a delay of zero move the clock forward?"],code:`function solve(start, delay) {
    return start + delay;
}`,pythonCode:`def solve(start, delay):
    return start + delay`,englishPseudocode:{javascript:`FUNCTION when does a timer finish?
    Start from the scheduling time
    Advance by the requested delay and return the finish time`,python:`FUNCTION when does a timer finish?
    Start from the scheduling time
    Advance by the requested delay and return the finish time`},walkthrough:`Schedule at time 7. Three milliseconds pass: 8, 9, then 10.
The timer completes at time 10.`,pythonWalkthrough:`Schedule at time 7. Three milliseconds pass: 8, 9, then 10.
The timer completes at time 10.`,explanation:"Zero elapsed time leaves the finish at the start time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 7
delay = 3
Output = 10`}],n=[{args:[7,3],want:10},{args:[4,0],want:4},{args:[0,0],want:0}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
