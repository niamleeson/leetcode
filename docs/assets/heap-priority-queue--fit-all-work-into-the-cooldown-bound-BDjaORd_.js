const e=`For unit jobs sharing one cooldown rule, a valid cooldown lower bound has already been computed using the maximum frequency and its ties. Given total task count jobs and that bound, return the shortest schedule length.

**Examples**

\`\`\`text
jobs = 10
bound = 8
Output = 10
\`\`\`

\`\`\`text
jobs = 6
bound = 8
Output = 8
\`\`\``,t=[{title:"Fit all work into the cooldown bound",intuition:"Every task requires a slot. Idle slots remain only when the most frequent labels force more time than the work itself.",approach:"Compare the amount of real work with the separated-label bound and keep the larger.",hints:["What if the cooldown arrangement predicts fewer slots than there are jobs?"],code:`function solve(jobs, bound) {
    return Math.max(jobs, bound);
}`,pythonCode:`def solve(jobs, bound):
    return max(jobs, bound)`,englishPseudocode:{javascript:`FUNCTION fit all work into the cooldown bound
    Determine the minimum length needed for all real tasks
    Compare it with the minimum imposed by repeat spacing
    Return the larger requirement`,python:`FUNCTION fit all work into the cooldown bound
    Determine the minimum length needed for all real tasks
    Compare it with the minimum imposed by repeat spacing
    Return the larger requirement`},walkthrough:`1. Ten jobs must be processed, while the most frequent labels impose a bound of 8.
2. A schedule of 8 slots cannot contain ten jobs. Other labels fill the cooldown gaps.
3. Return 10.`,pythonWalkthrough:`1. Ten jobs must be processed, while the most frequent labels impose a bound of 8.
2. A schedule of 8 slots cannot contain ten jobs. Other labels fill the cooldown gaps.
3. Return 10.`,explanation:"Together with the previous two exercises this is the frequency-based result used in Task Scheduler.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`jobs = 10
bound = 8
Output = 10`}],n=[{args:[10,8],want:10},{args:[6,8],want:8}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
