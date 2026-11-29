const n='Model a deterministic semaphore trace for workers A and B. A initially holds the turn. Each request appends one pending action for its worker. Whenever the holder has a pending action, run one, hand the turn to the other worker, and continue until the holder has no pending action. Return the actions that ran.\n\n**Examples**\n\n```text\nworkers = ["B", "A", "B", "A"]\nOutput = ["A", "B", "A", "B"]\n```\n\n```text\nworkers = ["B", "B"]\nOutput = []\n```',e=[{title:"Wake a waiting worker on permit handoff",intuition:"A blocked action stays pending until its worker receives the permit.",approach:"Give A the first turn. For each arriving request, remember one pending action for that worker. While the turn holder has work waiting: Complete one action and record its worker. Give the other worker the turn. Return the order of completed actions.",hints:["A blocked action stays pending until its worker receives the permit."],code:`function solve(workers) {
    const waiting = {A: 0, B: 0};
    let turn = "A";
    const run = [];
    for (const worker of workers) {
        waiting[worker]++;
        while (waiting[turn] > 0) {
            waiting[turn]--;
            run.push(turn);
            turn = turn === "A" ? "B" : "A";
        }
    }
    return run;
}`,pythonCode:`def solve(workers):
    waiting = {"A": 0, "B": 0}
    turn = "A"
    run = []
    for worker in workers:
        waiting[worker] += 1
        while waiting[turn]:
            waiting[turn] -= 1
            run.append(turn)
            turn = "B" if turn == "A" else "A"
    return run`,englishPseudocode:{javascript:`FUNCTION Wake a waiting worker on permit handoff
    Give A the first turn.
    For each arriving request, remember one pending action for that worker.
        While the turn holder has work waiting:
            Complete one action and record its worker.
            Give the other worker the turn.
    Return the order of completed actions.`,python:`FUNCTION Wake a waiting worker on permit handoff
    Give A the first turn.
    For each arriving request, remember one pending action for that worker.
        While the turn holder has work waiting:
            Complete one action and record its worker.
            Give the other worker the turn.
    Return the order of completed actions.`},walkthrough:`1. B arrives first and waits.
2. A arrives and runs. Its handoff wakes B, which runs and hands back to A.
3. Another B waits. The final A runs and wakes that B. Return A,B,A,B.`,pythonWalkthrough:`1. B arrives first and waits.
2. A arrives and runs. Its handoff wakes B, which runs and hands back to A.
3. Another B waits. The final A runs and wakes that B. Return A,B,A,B.`,explanation:"With one permit, runs alternate beginning with A. Waiting counts preserve requests that arrive too early. Draining them after every handoff reproduces the specified trace.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of submitted requests, including pending actions"},example:`workers = ["B", "A", "B", "A"]
Output = ["A", "B", "A", "B"]`}],r=[{args:[["B","A","B","A"]],want:["A","B","A","B"]},{args:[["B","B"]],want:[]},{args:[[]],want:[]},{args:[["A"]],want:["A"]}],t={descriptionMarkdown:n,solutions:e,cases:r};export{r as cases,t as default,n as descriptionMarkdown,e as solutions};
