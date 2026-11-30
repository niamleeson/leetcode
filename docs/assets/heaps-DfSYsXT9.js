const e={1353:{pseudocode:{javascript:`FUNCTION max events(events)
    Set g to an empty dictionary
    Set l to infinity
    Set r to 0
    For each s, e in events:
        If g does not contain s:
            Store an empty list under s in g
        Append e to the value stored under s in g
        Update l only if s is smaller
        Update r only if e is larger
    Set pq to a new MinPriorityQueue
    Set ans to 0
    For s from l up through r:
        While pq is not empty and the first item in pq is less than s:
            Remove the first item from pq
        For each e in the value stored under s in g if its test succeeds, otherwise an empty list:
            Enqueue e in pq
        If pq is not empty:
            Remove the first item from pq
            Increase ans by one
    Return ans`,python:`FUNCTION maxEvents(events)
    Set g to a map that initializes each missing key to an empty list
    Set l to inf and r to 0

    For each s and e in events:
        Append e to the value recorded for s in g
        Keep s as l if it is smaller than the current value
        Keep e as r if it is larger than the current value
    Start pq as an empty list
    Start ans at 0

    For s from l through r:
        While pq is not empty and the first entry in pq is less than s:
            Call heappop with pq

        For each e in the value recorded for s in g:
            Call heappush with pq and e
        If pq is not empty:
            Call heappop with pq
            Add 1 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maxEvents(events) {
    const g = new Map();
    let l = Infinity, r = 0;
    for (const [s, e] of events) {
        if (!g.has(s))
            g.set(s, []);
        g.get(s).push(e);
        l = Math.min(l, s);
        r = Math.max(r, e);
    }
    const pq = new MinPriorityQueue();
    let ans = 0;
    for (let s = l; s <= r; s++) {
        while (!pq.isEmpty() && pq.front() < s) {
            pq.dequeue();
        }
        for (const e of g.get(s) || []) {
            pq.enqueue(e);
        }
        if (!pq.isEmpty()) {
            pq.dequeue();
            ans++;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{e as default};
