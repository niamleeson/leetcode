const t=`Given a whole number n from 0 to 40, return the list of route counts for all staircase sizes from 0 through n. A move climbs one or two stairs. Include the one empty route at distance zero.

**Examples**

\`\`\`text
n = 5  →  [1, 1, 2, 3, 5, 8]
n = 0  →  [1]
\`\`\``,e=[{title:"Build counts from the smallest staircase",code:`function stairTable(n) {
    const ways = [1];
    for (let i = 1; i <= n; i++) {
        let total = ways[i - 1];
        if (i >= 2) {
            total += ways[i - 2];
        }
        ways.push(total);
    }
    return ways;
}`,pythonCode:`def stair_table(n):
    ways = [1]
    for i in range(1, n + 1):
        total = ways[i - 1]
        if i >= 2:
            total += ways[i - 2]
        ways.append(total)
    return ways`,englishPseudocode:{javascript:`FUNCTION build a table of route counts, given the staircase height
    Record one way to reach height zero by taking no moves

    Visit each height from the first stair up to the top:
        Start with the routes that reach this height by a final one-stair move
        If a final two-stair move could also reach this height:
            Include every route to the stair two places below
        Append the resulting count to the table

    Return the counts for all heights, including zero`,python:`FUNCTION build a table of route counts, given the staircase height
    Record one way to reach height zero by taking no moves

    Visit each height from the first stair up to the top:
        Start with the routes that reach this height by a final one-stair move
        If a final two-stair move could also reach this height:
            Include every route to the stair two places below
        Append the resulting count to the table

    Return the counts for all heights, including zero`},intuition:"The smaller counts needed for the next answer can be calculated first.",approach:"Begin with one way at zero. Visit each larger distance in order. Copy the count for one stair less, then add the count for two stairs less if it exists.",hints:["Which two entries must already exist when you calculate the value at index 4?"],explanation:"Index i means exactly i stairs. The one-stair and two-stair groups from the DFS recurrence now read earlier table cells. The loop goes upward so both cells have already been calculated.",walkthrough:`Start ways = [1].
i = 1: copy ways[0] = 1. A two-stair move cannot fit. Append 1: [1, 1].
i = 2: copy ways[1] = 1. Add ways[0] = 1. Append 2: [1, 1, 2].
i = 3: copy ways[2] = 2. Add ways[1] = 1. Append 3: [1, 1, 2, 3].
i = 4: copy ways[3] = 3. Add ways[2] = 2. Append 5: [1, 1, 2, 3, 5].
i = 5: copy ways[4] = 5. Add ways[3] = 3. Append 8: [1, 1, 2, 3, 5, 8].
The loop ends. Return [1, 1, 2, 3, 5, 8].`,pythonWalkthrough:`Start ways = [1].
i = 1: copy ways[0] = 1. A two-stair move cannot fit. Append 1: [1, 1].
i = 2: copy ways[1] = 1. Add ways[0] = 1. Append 2: [1, 1, 2].
i = 3: copy ways[2] = 2. Add ways[1] = 1. Append 3: [1, 1, 2, 3].
i = 4: copy ways[3] = 3. Add ways[2] = 2. Append 5: [1, 1, 2, 3, 5].
i = 5: copy ways[4] = 5. Add ways[3] = 3. Append 8: [1, 1, 2, 3, 5, 8].
The loop ends. Return [1, 1, 2, 3, 5, 8].`,timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1) output, O(1) extra",variables:{N:"N is the number of stairs to climb."},timeComplexityBreakdown:{variables:"N is the number of stairs to climb.",phases:[{label:"Fill N + 1 table entries",cost:"O(N + 1)"}],simplifications:["O(N + 1)"],note:"Each new entry uses at most two earlier entries. The returned list holds all N + 1 counts."},example:`n = 5  →  [1, 1, 2, 3, 5, 8]
n = 0  →  [1]`}],n={descriptionMarkdown:t,solutions:e};export{n as default,t as descriptionMarkdown,e as solutions};
