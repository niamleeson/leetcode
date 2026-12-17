const e=`Write solve(row, below). row contains 0 and 1. below contains the nonnegative upright-pyramid heights in the row immediately beneath it. Both arrays have the same positive length. Return the upright heights for row in column order. Treat heights outside the left and right boundaries as zero.

**Examples**

\`\`\`text
row = [1, 1, 0, 1, 1]
below = [1, 2, 2, 1, 1]
Output = [1, 2, 0, 2, 1]
\`\`\`

Column 1 sees [1, 2, 2] below and grows to height 2. Column 2 is barren. The two edge columns can only have height 1.

\`\`\`text
row = [1, 1, 1]
below = [0, 0, 0]
Output = [1, 1, 1]
\`\`\`

With no supporting cells, every planted cell starts at height 1.`,t={question:"How can you read below-left and below-right at the edges? Why build a new row?",answer:"Add a zero on each side of below. For column c read padded[c], padded[c + 1], and padded[c + 2]. Build a separate row so earlier writes cannot replace heights still needed by later columns."},n=[{title:"Build one row of pyramid heights",intuition:"Every new apex in a row uses a three-column window in the completed row below. All those windows must see the same original supports.",approach:"Pad below, allocate the new row with zeros, then update each planted column with one plus the minimum of its three supports.",hints:["At column 0, what height lies outside the left boundary?","Which three padded indices support original column 2?"],explanation:"The zeros represent missing neighbors and also keep barren cells at height zero. After completing a row, its heights are exactly the supports needed for the next row up. Reverse the processing direction to measure inverted pyramids.",code:`function solve(row, below) {
    const padded = [0, ...below, 0];
    const heights = new Array(row.length).fill(0);
    for (let c = 0; c < row.length; c++) {
        if (row[c] === 1) {
            heights[c] = 1 + Math.min(padded[c], padded[c + 1], padded[c + 2]);
        }
    }
    return heights;
}`,pythonCode:`def solve(row, below):
    padded = [0] + below + [0]
    heights = [0] * len(row)
    for c, planted in enumerate(row):
        if planted == 1:
            heights[c] = 1 + min(padded[c], padded[c + 1], padded[c + 2])
    return heights`,englishPseudocode:{javascript:`FUNCTION grow a row of planted cells
    Pad both ends of the supporting heights with zero
    Begin with a row of zero heights
    FOR each planted column
        Write one plus the smallest of the three supporting heights
    RETURN the new row`,python:`FUNCTION grow a row of planted cells
    Pad both ends of the supporting heights with zero
    Begin with a row of zero heights
    FOR each planted column
        Write one plus the smallest of the three supporting heights
    RETURN the new row`},walkthrough:"Pad [1, 2, 2, 1, 1] as [0, 1, 2, 2, 1, 1, 0]. The edges have a zero support. Columns 1 and 3 have minimum support 1, while column 2 is barren. Return [1, 2, 0, 2, 1].",pythonWalkthrough:"Start heights at five zeros. At c = 0 write 1, then at c = 1 write 2. Skip the barren c = 2. The last two assignments write 2 and 1, giving [1, 2, 0, 2, 1].",timeComplexity:"O(c)",spaceComplexity:"O(c) for the padded row and O(c) for the output",variables:{c:"number of columns"},example:`row = [1, 1, 0, 1, 1]
below = [1, 2, 2, 1, 1]
Output = [1, 2, 0, 2, 1]`}],o=[{args:[[1,1,0,1,1],[1,2,2,1,1]],want:[1,2,0,2,1]},{args:[[1,1,1],[0,0,0]],want:[1,1,1]},{args:[[0],[3]],want:[0]},{args:[[1],[1]],want:[1]},{args:[[1,1,1,1,1],[1,2,3,2,1]],want:[1,2,3,2,1]}],r={descriptionMarkdown:e,designCheck:t,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as designCheck,n as solutions};
