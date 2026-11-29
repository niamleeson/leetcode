const e=`owner[j] is the helper currently assigned to job j, or −1 if free. A new helper is waiting. A proposed list of distinct jobs is nonempty and ends at a free job; every preceding job is occupied. All proposed moves are acceptable to the helpers involved. Return the owners after assigning the waiting helper to the first job and moving each displaced helper to the next.

**Examples**

\`\`\`text
owner = [1, 2, -1]
waiting = 0
chain = [0, 1, 2]
Output = [0, 1, 2]
\`\`\`

\`\`\`text
owner = [-1]
waiting = 0
chain = [0]
Output = [0]
\`\`\``,n=[{title:"Follow a proposed chain of job reassignments",intuition:"A reassignment chain moves every previous owner to a new job and ends at a previously free job.",hints:["What must you save before overwriting an owner?"],approach:"Pass the displaced helper along the supplied path until no helper remains displaced.",explanation:"The chain ends at a free job and does not repeat jobs. Therefore exactly one additional helper gets a job.",code:`function solve(owner, waiting, chain) {
    const result = owner.slice();
    for (const job of chain) {
        const displaced = result[job];
        result[job] = waiting;
        waiting = displaced;
    }
    return result;
}`,pythonCode:`def solve(owner, waiting, chain):
    result = owner[:]
    for job in chain:
        displaced = result[job]
        result[job] = waiting
        waiting = displaced
    return result`,englishPseudocode:{javascript:`FUNCTION follow a proposed chain of job reassignments
    Copy the starting job owners
    For each job along the proposed chain:
        Remember the helper currently there
        Assign the waiting helper to this job
        Carry the displaced helper forward
    Return the assignments after reaching the free job`,python:`FUNCTION follow a proposed chain of job reassignments
    Copy the starting job owners
    For each job along the proposed chain:
        Remember the helper currently there
        Assign the waiting helper to this job
        Carry the displaced helper forward
    Return the assignments after reaching the free job`},walkthrough:"With owners [1,2,−1], new helper 0 takes job 0 and displaces 1. Helper 1 takes job 1 and displaces 2. Helper 2 takes the free job 2. Return [0,1,2].",pythonWalkthrough:"With owners [1,2,−1], new helper 0 takes job 0 and displaces 1. Helper 1 takes job 1 and displaces 2. Helper 2 takes the free job 2. Return [0,1,2].",timeComplexity:"O(J + L)",spaceComplexity:"O(J)",variables:{J:"number of jobs, including the copied output",L:"number of jobs in the proposed chain"},example:`owner = [1, 2, -1]
waiting = 0
chain = [0, 1, 2]
Output = [0, 1, 2]`}],t=[{args:[[1,2,-1],0,[0,1,2]],want:[0,1,2]},{args:[[-1],0,[0]],want:[0]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
