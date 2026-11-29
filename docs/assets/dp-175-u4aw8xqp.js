const e=`Given jobs (start, end, pay) of [(1, 3, 5), (2, 4, 8), (3, 5, 5)], find the best earnings. Reuse the same take-or-skip decision for each job.

Each job is [start, end, pay] with start before end and nonnegative pay. Endpoint-touching jobs are compatible.

**Examples**

\`\`\`text
jobs = [[1, 3, 5], [2, 4, 8], [3, 5, 5]]
Output = 10
\`\`\`

\`\`\`text
jobs = [[3, 6, 4], [1, 3, 3]]
Output = 7
\`\`\``,n=[{title:"Schedule a short list",intuition:"Sort by start time. Skipping the current job leaves all later jobs open; taking it leaves only jobs starting at or after its finish.",approach:"Sort the short list and solve the suffix after each take-or-skip decision.",hints:["Which earlier choice leaves the later job available?"],code:`function solve(jobs) {
    const ordered = [...jobs].sort((a, b) => a[0] - b[0]);
    const n = ordered.length;
    const best = Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        const [, end, pay] = ordered[i];
        let j = i + 1;
        while (j < n && ordered[j][0] < end) j++;
        best[i] = Math.max(best[i + 1], pay + best[j]);
    }
    return best[0];
}`,pythonCode:`def solve(jobs):
    ordered = sorted(jobs, key=lambda job: job[0])
    n = len(ordered)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        _, end, pay = ordered[i]
        j = i + 1
        while j < n and ordered[j][0] < end:
            j += 1
        best[i] = max(best[i + 1], pay + best[j])
    return best[0]`,englishPseudocode:{javascript:`FUNCTION schedule a short list
    Sort the jobs by start time and assign zero earnings beyond the final job
    For each job in reverse order:
        Scan forward past all jobs that overlap this one
        Compare skipping this job with taking its payment plus the best compatible continuation
        Save the higher earnings
    Return the best earnings available from the first job`,python:`FUNCTION schedule a short list
    Sort the jobs by start time and assign zero earnings beyond the final job
    For each job in reverse order:
        Scan forward past all jobs that overlap this one
        Compare skipping this job with taking its payment plus the best compatible continuation
        Save the higher earnings
    Return the best earnings available from the first job`},walkthrough:`The jobs are ordered A=(1,3,5), B=(2,4,8), C=(3,5,5).
After the last job earn 0.
C alone earns 5.
B overlaps C, so taking B earns 8 versus skipping for 5.
A can precede C, making 5 + 5 = 10 versus skipping for 8.
Return 10.`,pythonWalkthrough:`The jobs are ordered A=(1,3,5), B=(2,4,8), C=(3,5,5).
After the last job earn 0.
C alone earns 5.
B overlaps C, so taking B earns 8 versus skipping for 5.
A can precede C, making 5 + 5 = 10 versus skipping for 8.
Return 10.`,explanation:"Choosing a job rules out overlapping starts but leaves all compatible later jobs available.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"number of jobs"},example:`jobs = [[1, 3, 5], [2, 4, 8], [3, 5, 5]]
Output = 10`}],t=[{args:[[[1,3,5],[2,4,8],[3,5,5]]],want:10},{args:[[[3,6,4],[1,3,3]]],want:7}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
