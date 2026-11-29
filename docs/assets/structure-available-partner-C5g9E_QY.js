const e=`A candidate lists acceptable job IDs in preference order. Each entry in taken says whether the corresponding job already has an owner. Return the first acceptable unclaimed job, or -1 if all are claimed.

**Examples**

\`\`\`text
choices = [2, 0, 1]
taken = [false, true, true]
Output = 0
\`\`\`

\`\`\`text
choices = [1]
taken = [false, true]
Output = -1
\`\`\``,n=[{title:"Find an available partner",intuition:"Claiming an unused job grows a matching without disturbing any earlier assignments.",hints:["Whose list determines which jobs you can try?"],approach:"Scan acceptable jobs in order and stop at the first vacancy.",explanation:"Both sides of a matching may participate in at most one pair.",code:`function solve(choices, taken) {
    for (const job of choices) {
        if (!taken[job]) return job;
    }
    return -1;
}`,pythonCode:`def solve(choices, taken):
    for job in choices:
        if not taken[job]:
            return job
    return -1`,englishPseudocode:{javascript:`FUNCTION find an available partner
    For each acceptable job in preference order:
        If nobody has claimed it:
            Return this job.
    Report that no job is free.`,python:`FUNCTION find an available partner
    For each acceptable job in preference order:
        If nobody has claimed it:
            Return this job.
    Report that no job is free.`},walkthrough:`Job 2 is already taken.
Job 0 is free, so return 0 immediately.`,pythonWalkthrough:`Job 2 is already taken.
Job 0 is free, so return 0 immediately.`,timeComplexity:"O(C)",spaceComplexity:"O(1)",variables:{C:"Number of acceptable jobs."},example:`choices = [2, 0, 1]
taken = [false, true, true]
Output = 0`}],t=[{args:[[2,0,1],[!1,!0,!0]],want:0},{args:[[1],[!1,!0]],want:-1},{args:[[],[]],want:-1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
