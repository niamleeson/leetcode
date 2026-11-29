const e=`Batch sizes are positive integers in a fixed order. A bakery must run at least two and at most slots nonempty oven loads and has at least two batches. Each batch must remain whole, and each load takes the next consecutive batches. Return the smallest oven capacity sufficient. Assume 2 ≤ slots ≤ the number of batches.

**Examples**

\`\`\`text
batches = [2, 1, 4]
slots = 2
Output = 4
\`\`\`

\`\`\`text
batches = [3, 3, 3]
slots = 2
Output = 6
\`\`\``,a=[{title:"Reserve a bakery oven",intuition:"Larger ovens cannot need more loads. If the batches fit in one load, there are enough whole batches to split it into two loads.",approach:"For each candidate capacity, fill each load as far as possible in order. Search for the smallest capacity whose load count fits the shift.",hints:["Which candidate capacity can never work even before you count loads?"],code:`function solve(batches, slots) {
    let lo = 0;
    let hi = 0;
    for (const size of batches) {
        lo = Math.max(lo, size);
        hi += size;
    }
    while (lo < hi) {
        const cap = Math.floor((lo + hi) / 2);
        let loads = 1;
        let used = 0;
        for (const size of batches) {
            if (used + size > cap) {
                loads++;
                used = 0;
            }
            used += size;
        }
        if (loads <= slots) hi = cap;
        else lo = cap + 1;
    }
    return lo;
}`,pythonCode:`def solve(batches, slots):
    lo, hi = max(batches), sum(batches)
    while lo < hi:
        cap = (lo + hi) // 2
        loads = 1
        used = 0
        for size in batches:
            if used + size > cap:
                loads += 1
                used = 0
            used += size
        if loads <= slots:
            hi = cap
        else:
            lo = cap + 1
    return lo`,englishPseudocode:{javascript:`FUNCTION reserve a bakery oven
    Search between the largest batch and the total batch size
    While more than one capacity remains:
        Try the middle capacity
        Walk the batches in order, starting a fresh load only when needed
        If the loads fit the shift, keep this capacity and smaller candidates
        Otherwise keep only larger capacities
    Return the remaining capacity`,python:`FUNCTION reserve a bakery oven
    Search between the largest batch and the total batch size
    While more than one capacity remains:
        Try the middle capacity
        Walk the batches in order, starting a fresh load only when needed
        If the loads fit the shift, keep this capacity and smaller candidates
        Otherwise keep only larger capacities
    Return the remaining capacity`},walkthrough:`1. Batches [2,1,4], at most 2 loads. Search capacities 4 through 7.
2. At 5, [2,1] and [4] fit, so keep 4 through 5. At 4, the same two loads still fit.
3. Only capacity 4 remains. Return 4.`,pythonWalkthrough:`1. Batches [2,1,4], at most 2 loads. Search capacities 4 through 7.
2. At 5, [2,1] and [4] fit, so keep 4 through 5. At 4, the same two loads still fit.
3. Only capacity 4 remains. Return 4.`,explanation:"The capacity search, the per-candidate load count and the ability to split a load each play a different part.",timeComplexity:"O(N log(S + 1))",spaceComplexity:"O(1)",variables:{N:"number of batches",S:"sum of all batch sizes"},example:`batches = [2, 1, 4]
slots = 2
Output = 4`}],t=[{args:[[2,1,4],2],want:4},{args:[[3,3,3],2],want:6},{args:[[1,1,1],3],want:1}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
