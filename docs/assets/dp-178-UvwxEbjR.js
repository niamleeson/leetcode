const e=`Precompute the first compatible successor for every job with the search you just wrote. Use those positions in your existing scheduler.

Each job is [start, end, pay] with a positive duration. Jobs can touch at endpoints.

**Examples**

\`\`\`text
jobs = [[1, 3, 5], [2, 4, 8], [3, 5, 5]]
Output = 10
\`\`\`

\`\`\`text
jobs = [[4, 6, 7], [1, 5, 9]]
Output = 9
\`\`\`

\`\`\`text
jobs = []
Output = 0
\`\`\``,t=[{title:"Speed up the schedule search",intuition:"The earliest compatible successor divides the later jobs into overlapping and eligible parts. Binary search locates that boundary once per job.",approach:"Find each next index by binary search and apply the existing scheduling recurrence.",hints:["Can you find each successor by searching only later jobs?"],code:`function solve(jobs) {
    const ordered = [...jobs].sort((a, b) => a[0] - b[0]);
    const n = ordered.length;
    const next = [];
    for (let i = 0; i < n; i++) {
        let lo = i + 1;
        let hi = n;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (ordered[mid][0] < ordered[i][1]) lo = mid + 1;
            else hi = mid;
        }
        next.push(lo);
    }
    const best = Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        best[i] = Math.max(best[i + 1], ordered[i][2] + best[next[i]]);
    }
    return best[0];
}`,pythonCode:`def solve(jobs):
    from bisect import bisect_left
    ordered = sorted(jobs, key=lambda job: job[0])
    starts = [job[0] for job in ordered]
    n = len(ordered)
    jump = []
    for i, (_, end, _) in enumerate(ordered):
        jump.append(bisect_left(starts, end, lo=i + 1))
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        best[i] = max(best[i + 1], ordered[i][2] + best[jump[i]])
    return best[0]`,englishPseudocode:{javascript:`FUNCTION speed up the schedule search
    Sort the jobs by start time
    For each job:
        Search later start times by halves to find the first that reaches this job’s finish
        Save the position of that compatible successor
    Start at the end with zero earnings
    For each job working backward:
        Save the better of skipping it and taking it plus the best compatible continuation
    Return the best earnings from the beginning`,python:`FUNCTION speed up the schedule search
    Sort the jobs by start time
    For each job:
        Search later start times by halves to find the first that reaches this job’s finish
        Save the position of that compatible successor
    Start at the end with zero earnings
    For each job working backward:
        Save the better of skipping it and taking it plus the best compatible continuation
    Return the best earnings from the beginning`},walkthrough:`For A=(1,3,5), B=(2,4,8), C=(3,5,5), the successor search finds C for A. Neither B nor C has a later compatible job.
Working backward, C earns 5, B earns 8, and A plus C earns 10. The suffix earnings are [10, 8, 5, 0].
Return 10, the best earnings when every job is available.`,pythonWalkthrough:`For A=(1,3,5), B=(2,4,8), C=(3,5,5), the successor search finds C for A. Neither B nor C has a later compatible job.
Working backward, C earns 5, B earns 8, and A plus C earns 10. The suffix earnings are [10, 8, 5, 0].
Return 10, the best earnings when every job is available.`,explanation:"Precomputing the jump changes the cost of locating the next job while preserving the legal schedules.",timeComplexity:"O(N log(N + 1))",spaceComplexity:"O(N)",variables:{N:"number of jobs"},example:`jobs = [[1, 3, 5], [2, 4, 8], [3, 5, 5]]
Output = 10`}],n=[{args:[[[1,3,5],[2,4,8],[3,5,5]]],want:10},{args:[[[4,6,7],[1,5,9]]],want:9},{args:[[]],want:0}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
