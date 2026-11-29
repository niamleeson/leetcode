const e=`Given integer bids and positive k, return the kth-largest bid in a one-element list or [] if the stream is too short. Duplicate bids occupy separate ranks.

**Examples**

\`\`\`text
bids = [4, 1, 9, 7]
k = 2
Output = [7]
\`\`\`

\`\`\`text
bids = [2]
k = 2
Output = []
\`\`\``,n=[{title:"Keep the kth-largest bid through a whole stream",intuition:"Discarded bids cannot improve the cutoff later because it never decreases.",approach:"Maintain a min-heap capped at k winners, replacing its root only when an arriving bid exceeds it.",hints:["Until the winners fill k places, insert every bid."],code:`function solve(bids, k) {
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
    const winners = [];
    for (const bid of bids) {
        if (winners.length < k) push(winners, bid);
        else if (bid > winners[0]) {
            winners[0] = bid;
            sink(winners, 0);
        }
    }
    return winners.length < k ? [] : [winners[0]];
}`,pythonCode:`def solve(bids, k):
    import heapq
    winners = []
    for bid in bids:
        if len(winners) < k:
            heapq.heappush(winners, bid)
        elif bid > winners[0]:
            heapq.heapreplace(winners, bid)
    return [] if len(winners) < k else [winners[0]]`,englishPseudocode:{javascript:`FUNCTION keep the kth-largest bid through a whole stream
    Until the winners fill k places, insert every bid.
    For each later bid:
        Replace the smallest winner only when this bid beats it.
    Return the full winners’ cutoff or report too few bids.`,python:`FUNCTION keep the kth-largest bid through a whole stream
    Until the winners fill k places, insert every bid.
    For each later bid:
        Replace the smallest winner only when this bid beats it.
    Return the full winners’ cutoff or report too few bids.`},walkthrough:`1. With [4, 1, 9, 7] and k = 2, keep 4 and 1.
2. Bid 9 replaces 1. Bid 7 replaces 4. The two winners are 7 and 9. Return [7].`,pythonWalkthrough:`1. With [4, 1, 9, 7] and k = 2, keep 4 and 1.
2. Bid 9 replaces 1. Bid 7 replaces 4. The two winners are 7 and 9. Return [7].`,explanation:"Equal bids are separate candidates, though exchanging equal values at the cutoff cannot change its numerical value.",timeComplexity:"O((N + 1) × log(K + 2))",spaceComplexity:"O(K)",variables:{N:"Number of bids.",K:"Number of winning positions."},example:`bids = [4, 1, 9, 7]
k = 2
Output = [7]`}],i=[{args:[[4,1,9,7],2],want:[7]},{args:[[2],2],want:[]},{args:[[],1],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:i};export{i as cases,t as default,e as descriptionMarkdown,n as solutions};
