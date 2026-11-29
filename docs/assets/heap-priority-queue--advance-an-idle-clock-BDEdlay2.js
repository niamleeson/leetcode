const t=`When no job is ready and another job arrives at nextArrival, start that job at the later of now and nextArrival. Return the finish time for its duration.

**Examples**

\`\`\`text
now = 4
nextArrival = 9
duration = 3
Output = 12
\`\`\`

\`\`\`text
now = 8
nextArrival = 8
duration = 2
Output = 10
\`\`\``,n=[{title:"Advance an idle clock",intuition:"The schedule cannot change during an idle interval with no arrivals.",approach:"Start at the larger time and add the duration.",hints:["The clock need not visit every intermediate tick."],code:`function solve(now, nextArrival, duration) {
    return Math.max(now, nextArrival) + duration;
}`,pythonCode:`def solve(now, nextArrival, duration):
    return max(now,nextArrival) + duration`,englishPseudocode:{javascript:`FUNCTION advance the scheduler clock
    If the next job has not arrived, jump to its arrival time
    Run the job for its duration
    Return the time when the CPU is free`,python:`FUNCTION advance the scheduler clock
    If the next job has not arrived, jump to its arrival time
    Run the job for its duration
    Return the time when the CPU is free`},walkthrough:`1. At time 4 the next job arrives at 9.
2. Jump directly to 9 and run for 3.
3. Return finish time 12.`,pythonWalkthrough:`1. At time 4 the next job arrives at 9.
2. Jump directly to 9 and run for 3.
3. Return finish time 12.`,explanation:"Jumping through empty periods keeps runtime dependent on the number of jobs rather than the largest timestamp.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`now = 4
nextArrival = 9
duration = 3
Output = 12`}],e=[{args:[4,9,3],want:12},{args:[8,8,2],want:10}],r={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,r as default,t as descriptionMarkdown,n as solutions};
