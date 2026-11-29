const e="jobs[u] lists the distinct nonnegative job IDs helper u is willing to do. A helper can take at most one job and a job can have at most one helper. Return the maximum number of assigned helpers.\n\n**Examples**\n\n```text\njobs = [[0, 1], [0]]\nOutput = 2\n```\n\n```text\njobs = [[], []]\nOutput = 0\n```",t=[{title:"Assign the most helpers to distinct jobs",intuition:"When a preferred job is occupied, one successful chain of reassignments creates room without leaving anyone previously matched out of work.",hints:["Why should each new helper start with a fresh tried set?"],approach:"Try to extend the current matching by one, following chains of occupied jobs as necessary.",explanation:"A placement succeeds exactly when the existing matching has an augmenting path from this helper to a free job. Searching all possible chains preserves maximum size after each helper.",code:`function solve(jobs) {
    const owner = new Map();
    function place(u, tried) {
        for (const job of jobs[u]) {
            if (tried.has(job)) continue;
            tried.add(job);
            if (!owner.has(job) || place(owner.get(job), tried)) {
                owner.set(job, u);
                return true;
            }
        }
        return false;
    }
    let total = 0;
    for (let u = 0; u < jobs.length; u++) {
        if (place(u, new Set())) total++;
    }
    return total;
}`,pythonCode:`def solve(jobs):
    owner = {}
    def place(u, tried):
        for job in jobs[u]:
            if job in tried:
                continue
            tried.add(job)
            if job not in owner or place(owner[job], tried):
                owner[job] = u
                return True
        return False
    total = 0
    for u in range(len(jobs)):
        if place(u, set()):
            total += 1
    return total`,englishPseudocode:{javascript:`FUNCTION assign the most helpers to distinct jobs
    FUNCTION place a helper:
        Try each acceptable job not yet tried in this attempt
        If the job is free or its owner can move elsewhere:
            Assign the job to this helper and report success
        If every alternative fails, report failure
    Try each helper with a fresh set of tried jobs
    Return the number of successful placements`,python:`FUNCTION assign the most helpers to distinct jobs
    FUNCTION place a helper:
        Try each acceptable job not yet tried in this attempt
        If the job is free or its owner can move elsewhere:
            Assign the job to this helper and report success
        If every alternative fails, report failure
    Try each helper with a fresh set of tried jobs
    Return the number of successful placements`},walkthrough:"For [[0,1],[0]], assign helper 0 to job 0. Helper 1 needs job 0. Ask its owner to move; it skips the already tried job 0 and takes free job 1. Job 0 now goes to helper 1. Return 2.",pythonWalkthrough:"For [[0,1],[0]], assign helper 0 to job 0. Helper 1 needs job 0. Ask its owner to move; it skips the already tried job 0 and takes free job 1. Job 0 now goes to helper 1. Return 2.",timeComplexity:"O((H + 1) * (E + 1))",spaceComplexity:"O(H + E)",variables:{H:"number of helpers",E:"number of listed helper-to-job preferences"},example:`jobs = [[0, 1], [0]]
Output = 2`}],n=[{args:[[[0,1],[0]]],want:2},{args:[[[],[]]],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
