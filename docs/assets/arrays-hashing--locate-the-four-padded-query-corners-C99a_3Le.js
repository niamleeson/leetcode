const e=`A prefix at [r,c] covers the first r rows and first c columns. For inclusive matrix coordinates top,left,bottom,right, return the four lookup coordinates in [whole,above,left strip,overlap] order.

**Examples**

\`\`\`text
top = 1
left = 2
bottom = 1
right = 2
Output = [[2, 3], [1, 3], [2, 2], [1, 2]]
\`\`\`

\`\`\`text
top = 0
left = 0
bottom = 1
right = 1
Output = [[2, 2], [0, 2], [2, 0], [0, 0]]
\`\`\``,t=[{title:"Locate the four padded query corners",intuition:"Padded prefix coordinates describe boundaries between cells. An inclusive right or bottom coordinate must advance once to include its cell.",approach:"Convert the two inclusive ends into boundaries and combine them with the two starting boundaries.",hints:["The upper and left query bounds are already the boundaries before their first included cells."],code:`function solve(top, left, bottom, right) {
    return [[bottom + 1, right + 1], [top, right + 1], [bottom + 1, left], [top, left]];
}`,pythonCode:`def solve(top, left, bottom, right):
    return [[bottom+1,right+1],[top,right+1],[bottom+1,left],[top,left]]`,englishPseudocode:{javascript:`FUNCTION locate a query’s prefix corners
    Move just beyond the inclusive bottom and right edges to include them
    Use the top boundary for the strip of rows preceding the query
    Use the left boundary for the strip of columns preceding it
    Return both strip corners, their overlap and the whole corner in the requested order`,python:`FUNCTION locate a query’s prefix corners
    Move just beyond the inclusive bottom and right edges to include them
    Use the top boundary for the strip of rows preceding the query
    Use the left boundary for the strip of columns preceding it
    Return both strip corners, their overlap and the whole corner in the requested order`},walkthrough:`1. A one-cell query uses row 1, column 2.
2. The whole corner is [2,3]. The strip above ends at [1,3], and the left strip at [2,2].
3. Their overlap ends at [1,2]. Return [[2,3],[1,3],[2,2],[1,2]].`,pythonWalkthrough:`1. A one-cell query uses row 1, column 2.
2. The whole corner is [2,3]. The strip above ends at [1,3], and the left strip at [2,2].
3. Their overlap ends at [1,2]. Return [[2,3],[1,3],[2,2],[1,2]].`,explanation:"Use the four entries as whole minus above minus left plus overlap; a query touching the border automatically reads the zero padding.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`top = 1
left = 2
bottom = 1
right = 2
Output = [[2, 3], [1, 3], [2, 2], [1, 2]]`}],o=[{args:[1,2,1,2],want:[[2,3],[1,3],[2,2],[1,2]]},{args:[0,0,1,1],want:[[2,2],[0,2],[2,0],[0,0]]}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
