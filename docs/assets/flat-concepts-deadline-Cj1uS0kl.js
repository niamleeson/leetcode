const e=`A task and its timeout start together. The task resolves after duration milliseconds; the timeout fires at limit milliseconds. Return "value" if the task finishes first or ties, otherwise "timeout". Both times are nonnegative.

**Examples**

\`\`\`text
duration = 6
limit = 4
Output = "timeout"
\`\`\`

\`\`\`text
duration = 3
limit = 3
Output = "value"
\`\`\``,t=[{title:"Which task finishes before its deadline?",intuition:"The earlier completion determines the result. This exercise defines which event wins a tie.",hints:["How is waiting for the first event different from waiting for both events?"],approach:"Select the earlier completion, using the stated tie convention.",code:`function solve(duration, limit) {
    return duration <= limit ? "value" : "timeout";
}`,pythonCode:`def solve(duration, limit):
    return "value" if duration <= limit else "timeout"`,walkthrough:`A six-millisecond task faces a four-millisecond limit. At time 4 only the timeout is ready.
Return "timeout".`,pythonWalkthrough:`A six-millisecond task faces a four-millisecond limit. At time 4 only the timeout is ready.
Return "timeout".`,explanation:"Real timer APIs may order same-time events according to scheduling. The explicit tie rule keeps this small timing model deterministic.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION which task finishes before its deadline?
    Compare the two completion times
    Choose the value when it is ready before or at the limit
    Otherwise report the timeout`,python:`FUNCTION which task finishes before its deadline?
    Compare the two completion times
    Choose the value when it is ready before or at the limit
    Otherwise report the timeout`},example:`duration = 6
limit = 4
Output = "timeout"`}],i=[{args:[6,4],want:"timeout"},{args:[3,3],want:"value"},{args:[0,5],want:"value"}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
