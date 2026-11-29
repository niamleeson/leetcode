const e=`Each job is [arrival,duration]; its index is its ID. At the given time, all listed jobs are unfinished and unstarted. Return the eligible ID with shortest duration, preferring smaller ID on a tie, or -1 when none are ready.

**Examples**

\`\`\`text
jobs = [[0, 5], [2, 2], [3, 1]]
now = 2
Output = 1
\`\`\`

\`\`\`text
jobs = [[3, 1]]
now = 2
Output = -1
\`\`\`

\`\`\`text
jobs = [[0, 1], [0, 1]]
now = 0
Output = 0
\`\`\``,n=[{title:"Choose an eligible CPU job",intuition:"Arrival determines membership in the ready set. Duration and ID determine priority within that set.",approach:"Filter by current time and compare only the ready jobs.",hints:["The shortest job overall may not have arrived yet."],code:`function solve(jobs, now) {
    let best = -1;
    for (let i = 0; i < jobs.length; i++) {
        if (jobs[i][0] > now) {
            continue;
        }
        if (best === -1 || jobs[i][1] < jobs[best][1]) {
            best = i;
        }
    }
    return best;
}`,pythonCode:`def solve(jobs, now):
    best = -1
    for i in range(len(jobs)):
        if jobs[i][0] > now:
            continue
        if best == -1 or jobs[i][1] < jobs[best][1]:
            best = i
    return best`,englishPseudocode:{javascript:`FUNCTION pick a ready job
    Scan jobs in ID order so earlier IDs win ties
    Skip any job arriving after the current time
    Remember the eligible job with strictly shorter duration
    Return its ID or the missing marker`,python:`FUNCTION pick a ready job
    Scan jobs in ID order so earlier IDs win ties
    Skip any job arriving after the current time
    Remember the eligible job with strictly shorter duration
    Return its ID or the missing marker`},walkthrough:`1. At time 2 the jobs are [0,5], [2,2], and [3,1].
2. Job 0 is eligible, then job 1 replaces it with shorter duration.
3. Job 2 has not arrived. Return ID 1.`,pythonWalkthrough:`1. At time 2 the jobs are [0,5], [2,2], and [3,1].
2. Job 0 is eligible, then job 1 replaces it with shorter duration.
3. Job 2 has not arrived. Return ID 1.`,explanation:"A full scheduler scans arrivals once, pushes ready jobs into a heap keyed by duration and ID, and pops one job per scheduling decision.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`jobs = [[0, 5], [2, 2], [3, 1]]
now = 2
Output = 1`}],t=[{args:[[[0,5],[2,2],[3,1]],2],want:1},{args:[[[3,1]],2],want:-1},{args:[[[0,1],[0,1]],0],want:0}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
