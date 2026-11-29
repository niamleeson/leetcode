const e=`Fares is a small square matrix of nonnegative direct fares between every pair of stations. Its diagonal is zero. Given one valid station index stop, return a new matrix allowing each trip to use that station as an intermediate if cheaper.

**Examples**

\`\`\`text
fares = [[0, 2, 9], [2, 0, 3], [9, 3, 0]]
stop = 1
Output = [[0, 2, 5], [2, 0, 3], [5, 3, 0]]
\`\`\`

\`\`\`text
fares = [[0]]
stop = 0
Output = [[0]]
\`\`\``,t=[{title:"Allow one stopover in every fare",intuition:"Apply the same one-stop comparison independently for every ordered pair of stations.",hints:["Where do you read the fare from a starting station to the chosen stop?"],approach:"Build each output row using the cheaper of the direct fare and the two legs through the given station.",explanation:"Running a corresponding pass for every allowed stop gives the Floyd–Warshall recurrence.",code:`function solve(fares, stop) {
    return fares.map((row, a) => row.map((direct, b) => {
        const through = fares[a][stop] + fares[stop][b];
        return Math.min(direct, through);
    }));
}`,pythonCode:`def solve(fares, stop):
    result = []
    for a, row in enumerate(fares):
        updated = []
        for b, direct in enumerate(row):
            through = fares[a][stop] + fares[stop][b]
            updated.append(min(direct, through))
        result.append(updated)
    return result`,englishPseudocode:{javascript:`FUNCTION allow one stopover in every fare
    For every departure station:
        For every destination:
            Add the fare to the stop and the fare onward.
            Save the cheaper of this price and the original fare.
    Return all completed rows.`,python:`FUNCTION allow one stopover in every fare
    For every departure station:
        For every destination:
            Add the fare to the stop and the fare onward.
            Save the cheaper of this price and the original fare.
    Return all completed rows.`},walkthrough:`Use stop 1.
From 0: via fares are 4, 2, 5. Compare with 0, 2, 9 to save [0, 2, 5].
From 1: via fares are 2, 0, 3. All stay the same.
From 2: via fares are 5, 3, 6. Compare with 9, 3, 0 to save [5, 3, 0].
Return those three rows.`,pythonWalkthrough:`Use stop 1.
From 0: via fares are 4, 2, 5. Compare with 0, 2, 9 to save [0, 2, 5].
From 1: via fares are 2, 0, 3. All stay the same.
From 2: via fares are 5, 3, 6. Compare with 9, 3, 0 to save [5, 3, 0].
Return those three rows.`,timeComplexity:"O(V²)",spaceComplexity:"O(V²)",variables:{V:"Number of stations."},example:`fares = [[0, 2, 9], [2, 0, 3], [9, 3, 0]]
stop = 1
Output = [[0, 2, 5], [2, 0, 3], [5, 3, 0]]`}],r=[{args:[[[0,2,9],[2,0,3],[9,3,0]],1],want:[[0,2,5],[2,0,3],[5,3,0]]},{args:[[[0]],0],want:[[0]]}],a={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,a as default,e as descriptionMarkdown,t as solutions};
