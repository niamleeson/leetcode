const e="Sort a small list of integers using adjacent swaps. After each pass, leave the largest settled values at the right end alone. Return a sorted copy.\n\n**Examples**\n\n```text\nnums = [3, 2, 1]\nOutput = [1, 2, 3]\n```\n\n```text\nnums = []\nOutput = []\n```",n=[{title:"Settle one largest value per pass",intuition:"A pass puts the largest unsettled value at its final position. The next pass has one fewer position to visit.",approach:"Shrink the end of the active row after each left-to-right pass.",hints:["Which suffix is already in final order after two passes?"],code:`function solve(nums) {
    const row = nums.slice();
    for (let end = row.length - 1; end > 0; end--) {
        for (let j = 0; j < end; j++) {
            if (row[j] > row[j + 1]) {
                [row[j], row[j + 1]] = [row[j + 1], row[j]];
            }
        }
    }
    return row;
}`,pythonCode:`def solve(nums):
    row = nums.copy()
    for end in range(len(row) - 1, 0, -1):
        for j in range(end):
            if row[j] > row[j + 1]:
                row[j], row[j + 1] = row[j + 1], row[j]
    return row`,englishPseudocode:{javascript:`FUNCTION settle one largest value per pass
    Copy the row
    Until only one unsettled position remains:
        Sweep left to right through the unsettled part
            Exchange neighboring values whenever the larger one is on the left
        Leave the last position of this sweep settled
    Return the sorted row`,python:`FUNCTION settle one largest value per pass
    Copy the row
    Until only one unsettled position remains:
        Sweep left to right through the unsettled part
            Exchange neighboring values whenever the larger one is on the left
        Leave the last position of this sweep settled
    Return the sorted row`},walkthrough:`1. For [3, 2, 1], the first sweep swaps 3 and 2, then 3 and 1, leaving [2, 1, 3].
2. The second sweep visits only 2 and 1 and swaps them.
3. Return [1, 2, 3].`,pythonWalkthrough:`1. For [3, 2, 1], the first sweep swaps 3 and 2, then 3 and 1, leaving [2, 1, 3].
2. The second sweep visits only 2 and 1 and swaps them.
3. Return [1, 2, 3].`,explanation:"The settled suffix grows by one on every pass. Equal neighbors preserve their order.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"number of values, including the copied row in space"},example:`nums = [3, 2, 1]
Output = [1, 2, 3]`}],t=[{args:[[3,2,1]],want:[1,2,3]},{args:[[]],want:[]},{args:[[2,1,2]],want:[1,2,2]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
