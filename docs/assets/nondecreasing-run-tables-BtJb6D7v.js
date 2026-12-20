const n="A **non-decreasing run** is a stretch of neighboring values that stay equal or go up.\n\nWrite `solve(nums)` to return `[left, right]`.\n\n- `left[i]` is the length of the longest run **ending** at `i`.\n- `right[i]` is the length of the longest run **starting** at `i`.\n\nReturn `[[], []]` for empty input.\n\n**Examples**\n\n```text\nnums = [4, 4, 1, 3, 3]\nOutput = [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]]\n```\n\nThe drop from 4 to 1 separates `[4, 4]` and `[1, 3, 3]`.\n\n```text\nnums = [5, 3, 0]\nOutput = [[1, 1, 1], [1, 1, 1]]\n```",t=[{title:"Extend a run or start at 1",intuition:"With bits, a 0 broke the run. Here, a drop breaks the run, and every value counts on its own.",approach:"Start both lists at 1. Scan forward to build left and backward to build right. Extend a run whenever the pair is in non-decreasing order.",hints:["Can two equal values stay together?","When scanning backward, compare the current value with its right neighbor."],code:`function solve(nums) {
    const n = nums.length;
    const left = Array(n).fill(1);
    const right = Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        if (nums[i - 1] <= nums[i]) {
            left[i] = left[i - 1] + 1;
        }
    }
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }
    return [left, right];
}`,pythonCode:`def solve(nums):
    n = len(nums)
    left = [1] * n
    right = [1] * n

    for i in range(1, n):
        if nums[i - 1] <= nums[i]:
            left[i] = left[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if nums[i] <= nums[i + 1]:
            right[i] = right[i + 1] + 1
    return [left, right]`,englishPseudocode:{javascript:`FUNCTION build the two run tables
    Allocate two arrays filled with 1, one slot per input value.
    Walk from the second value to the end.
        If the preceding value can come before this one, extend its ending length by 1.
    Walk from the second-to-last value back to the beginning.
        If this value can come before the next one, extend the next starting length by 1.
    Return the ending table followed by the starting table.`,python:`FUNCTION build the two run tables
    Make two lists containing a 1 for each input index.
    Visit indices 1 through the last index in ascending order.
        If the left pair is in order, add 1 to the previous ending length.
    Visit the penultimate index down to 0 in descending order.
        If the right pair is in order, add 1 to the next starting length.
    Return the two lists in ending, starting order.`},walkthrough:`1. [4, 4] gives ending lengths 1, 2.
2. The drop starts a new run [1, 3, 3]. Its ending lengths are 1, 2, 3.
3. Read each run backward to fill right. Return [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]].`,pythonWalkthrough:`1. [4, 4] gives ending lengths 1, 2.
2. The drop starts a new run [1, 3, 3]. Its ending lengths are 1, 2, 3.
3. Read each run backward to fill right. Return [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]].`,explanation:"Going forward, extend if nums[i − 1] ≤ nums[i]. Going backward, extend if nums[i] ≤ nums[i + 1]. Both checks read the pair in its original order.",timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"number of values in nums"},example:`nums = [4, 4, 1, 3, 3]
Output = [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]]`}],e=[{args:[[4,4,1,3,3]],want:[[1,2,1,2,3],[2,1,3,2,1]]},{args:[[5,3,0]],want:[[1,1,1],[1,1,1]]},{args:[[]],want:[[],[]]},{args:[[-8]],want:[[1],[1]]},{args:[[-3,-1,-1,2]],want:[[1,2,3,4],[4,3,2,1]]},{args:[[0,3,-2,-1,4,-5]],want:[[1,2,1,2,3,1],[2,1,3,2,1,1]]}],i={question:"In [4, 4, 1], how long is the run ending at 1?",answer:"Just 1. The drop from 4 to 1 starts a new run."},r={descriptionMarkdown:n,solutions:t,cases:e,designCheck:i};export{e as cases,r as default,n as descriptionMarkdown,i as designCheck,t as solutions};
