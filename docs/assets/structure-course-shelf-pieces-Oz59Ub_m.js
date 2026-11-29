const e=`Four shelves numbered zero through three form pairs [0,1] and [2,3]. For an inclusive query [left,right], cover it using complete pairs whenever possible and individual shelves otherwise. Return the covered intervals from left to right.

**Examples**

\`\`\`text
left = 1
right = 3
Output = [[1, 1], [2, 3]]
\`\`\`

\`\`\`text
left = 0
right = 1
Output = [[0, 1]]
\`\`\``,t=[{title:"Choose whole pairs inside one shelf query",intuition:"A precomputed pair saves work only when both of its shelves belong to the query.",hints:["Can the pair starting at zero be used when the query begins at one?"],approach:"Advance through the query, selecting only aligned and fully covered pairs.",explanation:"Advancing past each chosen piece keeps pieces disjoint and leaves no gaps.",code:`function solve(left, right) {
    const pieces = [];
    let i = left;
    while (i <= right) {
        const end = i % 2 === 0 && i + 1 <= right ? i + 1 : i;
        pieces.push([i, end]);
        i = end + 1;
    }
    return pieces;
}`,pythonCode:`def solve(left, right):
    pieces = []
    i = left
    while i <= right:
        end = i + 1 if i % 2 == 0 and i + 1 <= right else i
        pieces.append([i, end])
        i = end + 1
    return pieces`,englishPseudocode:{javascript:`FUNCTION choose whole pairs inside one shelf query
    Start at the first uncovered shelf
        If both shelves of its pair begin here and fit, take the whole pair
        Otherwise use this one shelf
        Continue immediately after the part just taken
    Return the chosen pieces`,python:`FUNCTION choose whole pairs inside one shelf query
    Start at the first uncovered shelf
        If both shelves of its pair begin here and fit, take the whole pair
        Otherwise use this one shelf
        Continue immediately after the part just taken
    Return the chosen pieces`},walkthrough:"For shelves 1 through 3, take shelf 1 alone because shelf 0 is outside the query. At 2 the pair [2,3] fits. Return [[1,1],[2,3]].",pythonWalkthrough:"For shelves 1 through 3, take shelf 1 alone because shelf 0 is outside the query. At 2 the pair [2,3] fits. Return [[1,1],[2,3]].",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 1
right = 3
Output = [[1, 1], [2, 3]]`}],n=[{args:[1,3],want:[[1,1],[2,3]]},{args:[0,1],want:[[0,1]]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
