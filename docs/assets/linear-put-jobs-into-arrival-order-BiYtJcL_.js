const e="Each job is [arrival minute, ID]. Return all jobs in increasing arrival order. When jobs arrive together return smaller IDs first.\n\n**Examples**\n\n```text\njobs = [[3, 5], [1, 7], [1, 4]]\nOutput = [[1, 4], [1, 7], [3, 5]]\n```\n\n```text\njobs = []\nOutput = []\n```",t=[{title:"Put jobs into arrival order",intuition:"The arrival minute decides most comparisons, and the ID resolves ties.",approach:"Sort a copy using the pair of values in priority order.",hints:["Which key did the two-job comparison look at first?"],code:`function solve(jobs) {
    const copy = jobs.slice();
    copy.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return copy;
}`,pythonCode:`def solve(jobs):
    return sorted(jobs, key=lambda job: (job[0], job[1]))`,englishPseudocode:{javascript:`FUNCTION put jobs into arrival order
    Take a copy of the jobs
    Order the copy by arrival time
        Among jobs with the same time, put the smaller ID first
    Return the ordered jobs`,python:`FUNCTION put jobs into arrival order
    Take a copy of the jobs
    Order the copy by arrival time
        Among jobs with the same time, put the smaller ID first
    Return the ordered jobs`},walkthrough:`1. For [[3, 5], [1, 7], [1, 4]], put the two minute-1 jobs before the minute-3 job.
2. Between [1, 7] and [1, 4], ID 4 comes first.
3. Return [[1, 4], [1, 7], [3, 5]].`,pythonWalkthrough:`1. For [[3, 5], [1, 7], [1, 4]], put the two minute-1 jobs before the minute-3 job.
2. Between [1, 7] and [1, 4], ID 4 comes first.
3. Return [[1, 4], [1, 7], [3, 5]].`,explanation:"Reading keys in the same order for every comparison gives consistent ordering across the list.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of jobs"},example:`jobs = [[3, 5], [1, 7], [1, 4]]
Output = [[1, 4], [1, 7], [3, 5]]`}],o=[{args:[[[3,5],[1,7],[1,4]]],want:[[1,4],[1,7],[3,5]]},{args:[[]],want:[]},{args:[[[2,1],[2,1]]],want:[[2,1],[2,1]]}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
