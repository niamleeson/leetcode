const t=`Every shipment contains a positive count of boxes. Count the shipments that can be laid out in full rows of the given positive width.

**Examples**

\`\`\`text
counts = [9, 8, 3]
width = 3
Output = 2
\`\`\`

\`\`\`text
counts = []
width = 2
Output = 0
\`\`\``,n=[{title:"Count boxes that fit into complete rows",intuition:"The exact-fit condition can be checked independently for each shipment.",hints:["If a shipment leaves one extra box, does it contribute to the count?"],approach:"Apply the one-row divisibility test to each shipment and tally successes.",code:`function solve(counts, width) {
    let total = 0;
    for (const boxes of counts) {
        if (boxes % width === 0) total++;
    }
    return total;
}`,pythonCode:`def solve(counts, width):
    return sum(boxes % width == 0 for boxes in counts)`,walkthrough:`For [9, 8, 3] and width 3, 9 fits exactly, 8 leaves two, and 3 fits exactly.
Return 2.`,pythonWalkthrough:`For [9, 8, 3] and width 3, 9 fits exactly, 8 leaves two, and 3 fits exactly.
Return 2.`,explanation:"The same test can count failures by taking the opposite condition, as in exercises counting numbers requiring adjustment.",timeComplexity:"O(N + 1)",spaceComplexity:"O(1)",variables:{N:"number of shipments"},englishPseudocode:{javascript:`FUNCTION count boxes that fit into complete rows
    Start with no qualifying shipments
    Check every shipment for a leftover after making full rows
        Count it only if nothing remains
    Return the number of exact fits`,python:`FUNCTION count boxes that fit into complete rows
    Start with no qualifying shipments
    Check every shipment for a leftover after making full rows
        Count it only if nothing remains
    Return the number of exact fits`},example:`counts = [9, 8, 3]
width = 3
Output = 2`}],e=[{args:[[9,8,3],3],want:2},{args:[[],2],want:0},{args:[[1,2],1],want:2}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
