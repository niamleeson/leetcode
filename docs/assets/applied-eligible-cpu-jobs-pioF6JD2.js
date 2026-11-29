const e=`Given job arrival times and a clock time, return the indices of every job that is ready. A job that arrives exactly now is ready, and none of the listed jobs has started.

**Examples**

\`\`\`text
arrivals = [1, 4, 2]
now = 2
Output = [0, 2]
\`\`\`

\`\`\`text
arrivals = [3]
now = 2
Output = []
\`\`\``,n=[{title:"Find the jobs that have arrived",intuition:"Only arrivals at or before the clock time can compete for the next processor slot.",approach:"Begin with no ready job indices. For each job in input order: If it has arrived by the current time, keep its index. Return the ready indices.",hints:["Preserve input indices so a later step can look up each job’s duration."],code:`function solve(arrivals, now) {
    const ready = [];
    for (let i = 0; i < arrivals.length; i++) {
        if (arrivals[i] <= now) ready.push(i);
    }
    return ready;
}`,pythonCode:`def solve(arrivals, now):
    ready = []
    for i, arrival in enumerate(arrivals):
        if arrival <= now:
            ready.append(i)
    return ready`,englishPseudocode:{javascript:`FUNCTION Find the jobs that have arrived with arrivals, now
    Begin with no ready job indices.
    For each job in input order:
        If it has arrived by the current time, keep its index.
    Return the ready indices.`,python:`FUNCTION Find the jobs that have arrived with arrivals, now
    Begin with no ready job indices.
    For each job in input order:
        If it has arrived by the current time, keep its index.
    Return the ready indices.`},walkthrough:`1. Job 0 arrived at 1, before time 2. Keep 0.
2. Job 1 arrives at 4 and must wait.
3. Job 2 arrives exactly at 2. Keep 2 and return [0, 2].`,pythonWalkthrough:`1. Job 0 arrived at 1, before time 2. Keep 0.
2. Job 1 arrives at 4 and must wait.
3. Job 2 arrives exactly at 2. Keep 2 and return [0, 2].`,explanation:"Eligibility is a separate decision from choosing the highest-priority job among those that qualify.",timeComplexity:"O(N)",spaceComplexity:"O(K) including the output",variables:{N:"number of jobs",K:"number of ready jobs"},example:`arrivals = [1, 4, 2]
now = 2
Output = [0, 2]`}],t=[{args:[[1,4,2],2],want:[0,2]},{args:[[3],2],want:[]},{args:[[],8],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
