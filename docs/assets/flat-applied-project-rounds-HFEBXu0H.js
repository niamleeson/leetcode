const n=`Each project is [capital required, nonnegative profit] and can be chosen once. Required capital is a threshold you keep. Starting with capital, choose at most rounds projects and return the maximum final capital.

**Examples**

\`\`\`text
projects = [[1, 2], [3, 5], [0, 1]]
capital = 1
rounds = 2
Output = 8
\`\`\`

\`\`\`text
projects = []
capital = 0
rounds = 3
Output = 0
\`\`\``,e=[{title:"Fund several rounds of eligible projects",intuition:"Taking the largest available nonnegative profit leaves at least as many projects affordable next round as taking any smaller gain.",approach:"Sort projects by unlock cost and maintain a profit queue for all newly affordable projects on each round.",hints:["Sort projects by the capital needed to unlock them."],code:`function solve(projects, capital, rounds) {
    function push(h, x) {
        h.push(x);
        let i = h.length - 1;
        while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            if (h[p] <= h[i]) break;
            [h[p], h[i]] = [h[i], h[p]];
            i = p;
        }
    }
    function sink(h, i) {
        while (2*i + 1 < h.length) {
            let child = 2*i + 1;
            if (child + 1 < h.length && h[child+1] < h[child]) child++;
            if (h[i] <= h[child]) break;
            [h[i], h[child]] = [h[child], h[i]];
            i = child;
        }
    }
    function pop(h) {
        const first = h[0];
        const last = h.pop();
        if (h.length) {
            h[0] = last;
            sink(h, 0);
        }
        return first;
    }
    const byCost = projects.slice().sort((a,b) => a[0]-b[0]);
    const ready = [];
    let i = 0;
    for (let r = 0; r < rounds; r++) {
        while (i < byCost.length && byCost[i][0] <= capital) {
            push(ready, -byCost[i][1]);
            i++;
        }
        if (!ready.length) break;
        capital -= pop(ready);
    }
    return capital;
}`,pythonCode:`def solve(projects, capital, rounds):
    import heapq
    by_cost = sorted(projects)
    ready = []
    i = 0
    for _ in range(rounds):
        while i < len(by_cost) and by_cost[i][0] <= capital:
            heapq.heappush(ready, -by_cost[i][1])
            i += 1
        if not ready:
            break
        capital -= heapq.heappop(ready)
    return capital`,englishPseudocode:{javascript:`FUNCTION fund several rounds of eligible projects
    Sort projects by the capital needed to unlock them.
    For each available round:
        Add every newly affordable project to the profit queue.
        Stop if the queue is empty. Otherwise claim its largest gain and increase capital.
    Return the final capital.`,python:`FUNCTION fund several rounds of eligible projects
    Sort projects by the capital needed to unlock them.
    For each available round:
        Add every newly affordable project to the profit queue.
        Stop if the queue is empty. Otherwise claim its largest gain and increase capital.
    Return the final capital.`},walkthrough:`1. Capital 1 can fund [1, 2] and [0, 1], so claim profit 2 and reach 3.
2. The project [3, 5] now enters the queue. Claim 5 in round two and return 8.`,pythonWalkthrough:`1. Capital 1 can fund [1, 2] and [0, 1], so claim profit 2 and reach 3.
2. The project [3, 5] now enters the queue. Claim 5 in round two and return 8.`,explanation:"When choosing at most a fixed number of projects, the largest available gain keeps future capital at least as high as any alternative first choice.",timeComplexity:"O((N + 1) × log(N + 2))",spaceComplexity:"O(N + 1)",variables:{N:"Number of available projects."},example:`projects = [[1, 2], [3, 5], [0, 1]]
capital = 1
rounds = 2
Output = 8`}],t=[{args:[[[1,2],[3,5],[0,1]],1,2],want:8},{args:[[],0,3],want:0},{args:[[[0,4]],0,0],want:0}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
