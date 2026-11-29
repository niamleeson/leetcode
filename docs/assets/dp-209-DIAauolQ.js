const e=`Each request has a start time, an end time, and a payment. Return one set of compatible bookings with the highest total payment. Consecutive bookings may touch at their endpoints.

Each request is [start, end, payment] with positive duration. Return the chosen requests in starting-time order. Skip on an earnings tie.

**Examples**

\`\`\`text
jobs = [[1, 3, 5], [2, 4, 8], [3, 5, 5]]
Output = [[1, 3, 5], [3, 5, 5]]
\`\`\`

\`\`\`text
jobs = [[4, 6, 7], [1, 5, 9]]
Output = [[1, 5, 9]]
\`\`\`

\`\`\`text
jobs = []
Output = []
\`\`\``,n=[{title:"Museum bookings",intuition:"With the highest earnings known for every suffix, a job is essential to the chosen plan whenever its suffix earns more than skipping it.",approach:"Compute the best compatible earnings at each booking and recover the selected requests.",hints:["If you book this request, which is the first later request still available?"],code:`function solve(jobs) {
    const ordered = [...jobs].sort((a, b) => a[0] - b[0]);
    const n = ordered.length;
    const next = [];
    for (let i = 0; i < n; i++) {
        let lo = i + 1;
        let hi = n;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (ordered[mid][0] < ordered[i][1]) lo = mid + 1;
            else hi = mid;
        }
        next.push(lo);
    }
    const best = Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        best[i] = Math.max(best[i + 1], ordered[i][2] + best[next[i]]);
    }
    const booked = [];
    let i = 0;
    while (i < n) {
        if (best[i] > best[i + 1]) {
            booked.push(ordered[i]);
            i = next[i];
        } else {
            i++;
        }
    }
    return booked;
}`,pythonCode:`def solve(jobs):
    from bisect import bisect_left
    ordered = sorted(jobs, key=lambda job: job[0])
    starts = [job[0] for job in ordered]
    n = len(ordered)
    jump = []
    for i, (_, end, _) in enumerate(ordered):
        jump.append(bisect_left(starts, end, lo=i + 1))
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        best[i] = max(best[i + 1], ordered[i][2] + best[jump[i]])
    booked = []
    i = 0
    while i < n:
        if best[i] > best[i + 1]:
            booked.append(ordered[i])
            i = jump[i]
        else:
            i += 1
    return booked`,englishPseudocode:{javascript:`FUNCTION museum bookings
    Sort the jobs by start time
    For each job:
        Search later start times by halves to find the first that reaches this job’s finish
        Save the position of that compatible successor
    Start at the end with zero earnings
    For each job working backward:
        Save the better of skipping it and taking it plus the best compatible continuation
    Walk forward from the first job:
        If skipping would reduce the earnings, record the job and continue at its successor
        Otherwise advance one job
    Return the booked jobs in start-time order`,python:`FUNCTION museum bookings
    Sort the jobs by start time
    For each job:
        Search later start times by halves to find the first that reaches this job’s finish
        Save the position of that compatible successor
    Start at the end with zero earnings
    For each job working backward:
        Save the better of skipping it and taking it plus the best compatible continuation
    Walk forward from the first job:
        If skipping would reduce the earnings, record the job and continue at its successor
        Otherwise advance one job
    Return the booked jobs in start-time order`},walkthrough:`For A=(1,3,5), B=(2,4,8), C=(3,5,5), the successor search finds C for A. Neither B nor C has a later compatible job.
Working backward, C earns 5, B earns 8, and A plus C earns 10. The suffix earnings are [10, 8, 5, 0].
At A, 10 beats skipping for 8: book A and jump to C. At C, 5 beats skipping for 0: book C and finish. Return [A, C].`,pythonWalkthrough:`For A=(1,3,5), B=(2,4,8), C=(3,5,5), the successor search finds C for A. Neither B nor C has a later compatible job.
Working backward, C earns 5, B earns 8, and A plus C earns 10. The suffix earnings are [10, 8, 5, 0].
At A, 10 beats skipping for 8: book A and jump to C. At C, 5 beats skipping for 0: book C and finish. Return [A, C].`,explanation:"Successor indices exclude overlaps while allowing back-to-back appointments.",timeComplexity:"O(N log(N + 1))",spaceComplexity:"O(N)",variables:{N:"number of jobs"},example:`jobs = [[1, 3, 5], [2, 4, 8], [3, 5, 5]]
Output = [[1, 3, 5], [3, 5, 5]]`}],t=[{args:[[[1,3,5],[2,4,8],[3,5,5]]],want:[[1,3,5],[3,5,5]]},{args:[[[4,6,7],[1,5,9]]],want:[[1,5,9]]},{args:[[]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
