const e=`Two workers called A and B must alternate. Given the current permit holder and a sequence of single attempts, return the workers whose attempts succeeded. A successful worker immediately gives the permit to the other. A failed attempt is dropped in this sequential trace.

**Examples**

\`\`\`text
holder = "A"
attempts = ["B", "A", "A", "B"]
Output = ["A", "B"]
\`\`\`

\`\`\`text
holder = "B"
attempts = ["B", "A"]
Output = ["B", "A"]
\`\`\``,t=[{title:"Pass the permit to the other worker",intuition:"The permit tells you whose turn it is. A rejected attempt never changes the turn.",approach:"Start with no completed attempts. For each worker that tries: If it holds the permit: Record that worker as having completed. Give the permit to the other worker. Return the completed attempts.",hints:["Only pass the permit after a successful action."],code:`function solve(holder, attempts) {
    const completed = [];
    for (const worker of attempts) {
        if (worker === holder) {
            completed.push(worker);
            holder = worker === "A" ? "B" : "A";
        }
    }
    return completed;
}`,pythonCode:`def solve(holder, attempts):
    completed = []
    for worker in attempts:
        if worker == holder:
            completed.append(worker)
            holder = "B" if worker == "A" else "A"
    return completed`,englishPseudocode:{javascript:`FUNCTION Pass the permit to the other worker with holder, attempts
    Start with no completed attempts.
    For each worker that tries:
        If it holds the permit:
            Record that worker as having completed.
            Give the permit to the other worker.
    Return the completed attempts.`,python:`FUNCTION Pass the permit to the other worker with holder, attempts
    Start with no completed attempts.
    For each worker that tries:
        If it holds the permit:
            Record that worker as having completed.
            Give the permit to the other worker.
    Return the completed attempts.`},walkthrough:`1. B tries first while A holds the permit. Nothing happens.
2. A succeeds. Record A and pass the permit to B.
3. A tries again and is skipped.
4. B succeeds and passes the permit to A. Return ["A", "B"].`,pythonWalkthrough:`1. B tries first while A holds the permit. Nothing happens.
2. A succeeds. Record A and pass the permit to B.
3. A tries again and is skipped.
4. B succeeds and passes the permit to A. Return ["A", "B"].`,explanation:"Ownership changes exactly once per successful attempt, which enforces alternating completions. In a threaded implementation the semaphore handles waiting and waking.",timeComplexity:"O(N)",spaceComplexity:"O(K) including the output",variables:{N:"number of attempts",K:"number of successful attempts"},example:`holder = "A"
attempts = ["B", "A", "A", "B"]
Output = ["A", "B"]`}],r=[{args:["A",["B","A","A","B"]],want:["A","B"]},{args:["B",["B","A"]],want:["B","A"]},{args:["A",[]],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
