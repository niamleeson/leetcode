const e=`An array has been grouped into fixed-width blocks. Sums gives each block total. Given a valid inclusive query from left to right and a positive width, return the query sum. Use a stored sum when a full-width block fits. Otherwise read one value.

**Examples**

\`\`\`text
values = [1, 2, 3, 4, 5, 6]
sums = [3, 7, 11]
width = 2
left = 1
right = 4
Output = 14
\`\`\`

\`\`\`text
values = [2, 3]
sums = [5]
width = 2
left = 0
right = 1
Output = 5
\`\`\``,t=[{title:"Use a precomputed block when it fits",intuition:"An aligned full block can replace several reads. At an edge, only the individual values that belong to the query are safe.",hints:["What two conditions let you add a whole block at once?"],approach:"Walk from the left edge, jumping by a block when aligned and contained, otherwise by one position.",explanation:"The chosen pieces are disjoint and together cover exactly the requested positions. Width near the square root of the input balances block reads and edge reads.",code:`function solve(values, sums, width, left, right) {
    let total = 0;
    while (left <= right) {
        if (left % width === 0 && left + width - 1 <= right) {
            total += sums[Math.floor(left / width)];
            left += width;
        } else {
            total += values[left];
            left++;
        }
    }
    return total;
}`,pythonCode:`def solve(values, sums, width, left, right):
    total = 0
    while left <= right:
        if left % width == 0 and left + width - 1 <= right:
            total += sums[left // width]
            left += width
        else:
            total += values[left]
            left += 1
    return total`,englishPseudocode:{javascript:`FUNCTION use a precomputed block when it fits
    Start with zero at the first requested position.
    While the requested range has entries left:
        If a whole block starts here and fits:
            Add its stored sum and skip the block.
        Otherwise:
            Add just this entry and advance once.
    Return the total.`,python:`FUNCTION use a precomputed block when it fits
    Start with zero at the first requested position.
    While the requested range has entries left:
        If a whole block starts here and fits:
            Add its stored sum and skip the block.
        Otherwise:
            Add just this entry and advance once.
    Return the total.`},walkthrough:`Left is 1, inside a block, so add 2 and move to 2.
The block covering 2–3 fits. Add 7 and move to 4. The total is 9.
The block covering 4–5 would pass the right edge. Add only 5.
Move to 5 and stop. Return 14.`,pythonWalkthrough:`Left is 1, inside a block, so add 2 and move to 2.
The block covering 2–3 fits. Add 7 and move to 4. The total is 9.
The block covering 4–5 would pass the right edge. Add only 5.
Move to 5 and stop. Return 14.`,timeComplexity:"O(B + N / B)",spaceComplexity:"O(1)",variables:{B:"Fixed block width.",N:"Number of values."},example:`values = [1, 2, 3, 4, 5, 6]
sums = [3, 7, 11]
width = 2
left = 1
right = 4
Output = 14`}],n=[{args:[[1,2,3,4,5,6],[3,7,11],2,1,4],want:14},{args:[[2,3],[5],2,0,1],want:5},{args:[[4],[4],3,0,0],want:4}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
