const e="An account records signed daily changes. Return the largest number of consecutive days over which the account ends at exactly its starting balance, or zero when no such days exist.\n\n**Examples**\n\n```text\nchanges = [2, -2, 3, 0, -3]\nOutput = 5\n```\n\n```text\nchanges = [1, 2, 3]\nOutput = 0\n```\n\n```text\nchanges = [3, 1, -1, 1, -1]\nOutput = 4\n```",n=[{title:"Longest settled account interval",intuition:"Equal balances at two boundaries enclose zero net change. The earliest matching boundary gives the longest interval ending today.",approach:"Carry the running total, store its earliest boundary, and compare distances on later visits.",hints:["What should you remember about the first time a running total appears?"],code:`function solve(changes) {
    const first = new Map([[0, 0]]);
    let total = 0;
    let best = 0;
    for (let i = 0; i < changes.length; i++) {
        total += changes[i];
        const end = i + 1;
        if (first.has(total)) {
            best = Math.max(best, end - first.get(total));
        } else {
            first.set(total, end);
        }
    }
    return best;
}`,pythonCode:`def solve(changes):
    first = {0: 0}
    total = 0
    best = 0
    for i in range(len(changes)):
        total += changes[i]
        end = i+1
        if total in first:
            best = max(best,end-first[total])
        else:
            first[total] = end
    return best`,englishPseudocode:{javascript:`FUNCTION find a long settled interval
    Remember that balance zero first occurred before day one
    For each day, update the running balance and identify the ending boundary
    If this balance was seen, compare the distance from its earliest boundary with the best length
    If it is new, remember this first boundary
    Return the longest settled interval`,python:`FUNCTION find a long settled interval
    Remember that balance zero first occurred before day one
    For each day, update the running balance and identify the ending boundary
    If this balance was seen, compare the distance from its earliest boundary with the best length
    If it is new, remember this first boundary
    Return the longest settled interval`},walkthrough:`1. For [2,−2,3,0,−3], balances start at zero, reach 2, then return to zero after two days.
2. Balance 3 first appears at boundary 3 and repeats at 4, spanning one day.
3. The final zero matches boundary 0, spanning five days. Return 5.`,pythonWalkthrough:`1. For [2,−2,3,0,−3], balances start at zero, reach 2, then return to zero after two days.
2. Balance 3 first appears at boundary 3 and repeats at 4, spanning one day.
3. The final zero matches boundary 0, spanning five days. Return 5.`,explanation:"Counting all earlier matching totals answers how many settled intervals exist. Remembering only the earliest position answers the different question of maximum duration.",timeComplexity:"O(N)",spaceComplexity:"O(D)",variables:{N:"Number of days.",D:"Number of distinct running balances, including the initial zero."},example:`changes = [2, -2, 3, 0, -3]
Output = 5`}],t=[{args:[[2,-2,3,0,-3]],want:5},{args:[[1,2,3]],want:0},{args:[[3,1,-1,1,-1]],want:4}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
