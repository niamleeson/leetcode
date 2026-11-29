const t="Perform exactly one left-to-right bubble-sort pass on a copy of the integer list. At each adjacent pair, swap if the left value is larger. Return the resulting list.\n\n**Examples**\n\n```text\nnums = [4, 2, 3, 1]\nOutput = [2, 3, 1, 4]\n```\n\n```text\nnums = []\nOutput = []\n```",e=[{title:"Move the larger neighbor right",intuition:"Each adjacent comparison lets the larger of the two values continue toward the right.",approach:"Copy the input. Inspect every neighboring pair from left to right and fix its order.",hints:["Which position must contain a largest value at the end of a full pass?"],code:`function solve(nums) {
    const row = nums.slice();
    for (let i = 1; i < row.length; i++) {
        if (row[i - 1] > row[i]) {
            [row[i - 1], row[i]] = [row[i], row[i - 1]];
        }
    }
    return row;
}`,pythonCode:`def solve(nums):
    row = nums.copy()
    for i in range(1, len(row)):
        if row[i - 1] > row[i]:
            row[i - 1], row[i] = row[i], row[i - 1]
    return row`,englishPseudocode:{javascript:`FUNCTION move the larger neighbor right
    Take a copy of the row
    Working left to right, visit each adjacent pair:
        If the earlier value is larger, exchange the two
    Return the updated row`,python:`FUNCTION move the larger neighbor right
    Take a copy of the row
    Working left to right, visit each adjacent pair:
        If the earlier value is larger, exchange the two
    Return the updated row`},walkthrough:`1. Start [4, 2, 3, 1].
2. Swap 4 with 2 to get [2, 4, 3, 1].
3. Swap 4 with 3 to get [2, 3, 4, 1].
4. Swap 4 with 1 to get [2, 3, 1, 4].
5. Return that row.`,pythonWalkthrough:`1. Start [4, 2, 3, 1].
2. Swap 4 with 2 to get [2, 4, 3, 1].
3. Swap 4 with 3 to get [2, 3, 4, 1].
4. Swap 4 with 1 to get [2, 3, 1, 4].
5. Return that row.`,explanation:"One pass settles a largest value at the right end; earlier positions may still be out of order.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of values, including the copied row in space"},example:`nums = [4, 2, 3, 1]
Output = [2, 3, 1, 4]`}],n=[{args:[[4,2,3,1]],want:[2,3,1,4]},{args:[[]],want:[]},{args:[[2,2]],want:[2,2]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
