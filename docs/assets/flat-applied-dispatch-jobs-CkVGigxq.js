const e="Each job [arrival, duration] has its index as its ID. A free processor selects the shortest ready job, breaking ties by smaller ID. A running job finishes before another begins. Wait when nothing is ready. Return the full service order.\n\n**Examples**\n\n```text\njobs = [[0, 3], [1, 4], [2, 1]]\nOutput = [0, 2, 1]\n```\n\n```text\njobs = []\nOutput = []\n```",n=[{title:"Run a small single-processor schedule",intuition:"Readiness changes only when the processor finishes work or encounters the next arrival while idle.",approach:"Begin with every job pending and the clock at zero. While jobs remain: Find jobs that have arrived and have yet to run. If none are ready, jump to the next arrival. Otherwise run the shortest ready job, preferring the smallest ID on a tie. Record that job and advance the clock by its duration. Return the order.",hints:["Readiness changes only when the processor finishes work or encounters the next arrival while idle."],code:`function solve(jobs) {
    const done = new Set();
    const order = [];
    let clock = 0;
    while (done.size < jobs.length) {
        let nextArrival = Infinity;
        let best = -1;
        for (let i = 0; i < jobs.length; i++) {
            if (done.has(i)) continue;
            const [arrival, duration] = jobs[i];
            nextArrival = Math.min(nextArrival, arrival);
            if (arrival <= clock && (best < 0 || duration < jobs[best][1])) best = i;
        }
        if (best === -1) clock = nextArrival;
        else {
            done.add(best);
            order.push(best);
            clock += jobs[best][1];
        }
    }
    return order;
}`,pythonCode:`def solve(jobs):
    done = set()
    order = []
    clock = 0
    while len(done) < len(jobs):
        pending = [i for i in range(len(jobs)) if i not in done]
        ready = [i for i in pending if jobs[i][0] <= clock]
        if not ready:
            clock = min(jobs[i][0] for i in pending)
        else:
            best = min(ready, key=lambda i: (jobs[i][1], i))
            done.add(best)
            order.append(best)
            clock += jobs[best][1]
    return order`,englishPseudocode:{javascript:`FUNCTION Run a small single-processor schedule
    Begin with every job pending and the clock at zero.
    While jobs remain:
        Find jobs that have arrived and have yet to run.
        If none are ready, jump to the next arrival.
        Otherwise run the shortest ready job, preferring the smallest ID on a tie.
        Record that job and advance the clock by its duration.
    Return the order.`,python:`FUNCTION Run a small single-processor schedule
    Begin with every job pending and the clock at zero.
    While jobs remain:
        Find jobs that have arrived and have yet to run.
        If none are ready, jump to the next arrival.
        Otherwise run the shortest ready job, preferring the smallest ID on a tie.
        Record that job and advance the clock by its duration.
    Return the order.`},walkthrough:`1. At time 0, only job 0 can run. It finishes at 3.
2. Jobs 1 and 2 are then ready. Job 2 lasts 1, so it runs until 4.
3. Job 1 finishes the schedule. Return [0,2,1].`,pythonWalkthrough:`1. At time 0, only job 0 can run. It finishes at 3.
2. Jobs 1 and 2 are then ready. Job 2 lasts 1, so it runs until 4.
3. Job 1 finishes the schedule. Return [0,2,1].`,explanation:"Every choice follows the given priority within the ready set. A small input lets us scan pending jobs directly and concentrate on dispatch order.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"number of jobs"},example:`jobs = [[0, 3], [1, 4], [2, 1]]
Output = [0, 2, 1]`}],t=[{args:[[[0,3],[1,4],[2,1]]],want:[0,2,1]},{args:[[]],want:[]},{args:[[[4,3],[2,3]]],want:[1,0]},{args:[[[4,2],[1,1],[4,2],[0,1]]],want:[3,1,0,2]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
