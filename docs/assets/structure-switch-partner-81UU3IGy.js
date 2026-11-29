const e=`A newcomer can only do job A, which already has an owner. The current owner can move to any job in alternatives, listed in preference order. Owners is an array of worker IDs with -1 for empty jobs. A is a valid occupied job, alternatives excludes A, and the newcomer is unmatched. Return a new owners array after the first possible move, or a copy of the original if no move fits.

**Examples**

\`\`\`text
owners = [7, -1, 8]
a = 0
alternatives = [2, 1]
newcomer = 4
Output = [4, 7, 8]
\`\`\`

\`\`\`text
owners = [7, 8]
a = 0
alternatives = [1]
newcomer = 4
Output = [7, 8]
\`\`\``,n=[{title:"Make room with one reassignment",intuition:"An occupied job can still serve a newcomer when its current owner has a free alternative.",hints:["Whose assignment must you remember before filling job A?"],approach:"Copy the owners, find the first vacancy permitted for the old owner, then perform both assignments.",explanation:"One existing match moves and a new match appears. Longer augmenting paths repeat this idea.",code:`function solve(owners, a, alternatives, newcomer) {
    const result = owners.slice();
    for (const job of alternatives) {
        if (result[job] === -1) {
            result[job] = result[a];
            result[a] = newcomer;
            break;
        }
    }
    return result;
}`,pythonCode:`def solve(owners, a, alternatives, newcomer):
    result = owners.copy()
    for job in alternatives:
        if result[job] == -1:
            result[job] = result[a]
            result[a] = newcomer
            break
    return result`,englishPseudocode:{javascript:`FUNCTION make room with one reassignment
    Copy the current job assignments.
    For each alternative:
        If the job is empty:
            Move the old owner there.
            Give the freed job to the newcomer and stop looking.
    Return the resulting assignments.`,python:`FUNCTION make room with one reassignment
    Copy the current job assignments.
    For each alternative:
        If the job is empty:
            Move the old owner there.
            Give the freed job to the newcomer and stop looking.
    Return the resulting assignments.`},walkthrough:`Job 0 belongs to worker 7.
Job 2 is occupied by 8. Job 1 is free.
Move worker 7 to job 1. Give job 0 to worker 4.
Return [4, 7, 8].`,pythonWalkthrough:`Job 0 belongs to worker 7.
Job 2 is occupied by 8. Job 1 is free.
Move worker 7 to job 1. Give job 0 to worker 4.
Return [4, 7, 8].`,timeComplexity:"O(J + C)",spaceComplexity:"O(J)",variables:{J:"Number of jobs in the returned copy.",C:"Number of alternatives."},example:`owners = [7, -1, 8]
a = 0
alternatives = [2, 1]
newcomer = 4
Output = [4, 7, 8]`}],t=[{args:[[7,-1,8],0,[2,1],4],want:[4,7,8]},{args:[[7,8],0,[1],4],want:[7,8]},{args:[[7],0,[],4],want:[7]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
