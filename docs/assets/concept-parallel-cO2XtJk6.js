const t=`Two timers are started at time zero. Their durations are nonnegative integers a and b. Return the earliest time when both are complete in this timing model.

**Examples**

\`\`\`text
a = 2
b = 5
Output = 5
\`\`\`

\`\`\`text
a = 0
b = 0
Output = 0
\`\`\``,e=[{title:"Wait for both timers",intuition:"The shorter timer can finish while the longer timer is still running.",approach:"Compare the durations of the two timers started together and choose the later finish.",hints:["At the first completion, could the other timer still be active?"],code:`function solve(a, b) {
    return Math.max(a, b);
}`,pythonCode:`def solve(a, b):
    return max(a, b)`,englishPseudocode:{javascript:`FUNCTION wait for both timers
    Find the finish time for each timer starting from zero
    Return the later finish because both must be complete`,python:`FUNCTION wait for both timers
    Find the finish time for each timer starting from zero
    Return the later finish because both must be complete`},walkthrough:`Timers of 2 and 5 both start at zero.
At time 2 the first is done and the other has 3 milliseconds left.
At time 5 both are done. Return 5.`,pythonWalkthrough:`Timers of 2 and 5 both start at zero.
At time 2 the first is done and the other has 3 milliseconds left.
At time 5 both are done. Return 5.`,explanation:"By the later finish both timers have completed. At any earlier time at least the slower one is still running.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 5
Output = 5`}],n=[{args:[2,5],want:5},{args:[0,0],want:0},{args:[7,1],want:7}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
