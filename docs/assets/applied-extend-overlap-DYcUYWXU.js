const e=`Two closed intervals arrive in nondecreasing start order. Return both intervals if a gap separates them. Otherwise return a list containing their union. Endpoints that touch belong to both intervals.

**Examples**

\`\`\`text
first = [2, 5]
second = [4, 8]
Output = [[2, 8]]
\`\`\`

\`\`\`text
first = [1, 2]
second = [4, 7]
Output = [[1, 2], [4, 7]]
\`\`\``,t=[{title:"Merge or keep two intervals separate",intuition:"A gap forces two separate pieces. Overlap allows one continuous piece through the larger end.",approach:"If the second interval starts beyond the first end, return both pieces. Otherwise keep the first start and the farther end as one merged piece.",hints:["Compare the second start to the first end before choosing whether to merge."],code:`function solve(first, second) {
    if (second[0] > first[1]) return [first, second];
    return [[first[0], Math.max(first[1], second[1])]];
}`,pythonCode:`def solve(first, second):
    if second[0] > first[1]:
        return [first, second]
    return [[first[0], max(first[1], second[1])]]`,englishPseudocode:{javascript:`FUNCTION Merge or keep two intervals separate with first, second
    If the second interval starts beyond the first end, return both pieces.
    Otherwise keep the first start and the farther end as one merged piece.`,python:`FUNCTION Merge or keep two intervals separate with first, second
    If the second interval starts beyond the first end, return both pieces.
    Otherwise keep the first start and the farther end as one merged piece.`},walkthrough:`1. The second start is 4, within the first interval [2, 5].
2. The farther end is 8.
3. Return one merged piece, [[2, 8]].`,pythonWalkthrough:`1. The second start is 4, within the first interval [2, 5].
2. The farther end is 8.
3. Return one merged piece, [[2, 8]].`,explanation:"The intervals are sorted by start, so only the second start can create a gap.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [2, 5]
second = [4, 8]
Output = [[2, 8]]`}],n=[{args:[[2,5],[4,8]],want:[[2,8]]},{args:[[1,2],[4,7]],want:[[1,2],[4,7]]},{args:[[1,4],[4,4]],want:[[1,4]]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
