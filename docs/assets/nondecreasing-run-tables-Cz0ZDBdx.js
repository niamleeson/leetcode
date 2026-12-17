const e="Write `solve(nums)` for an array of integers. Return `[left, right]`, two arrays in the original index order. `left[i]` is the length of the longest contiguous non-decreasing run that **ends** at index `i`. `right[i]` is the length of the longest such run that **starts** at `i`. A run may use equal neighbors. A single value has length 1. Return `[[], []]` for empty input.\n\nIn the binary streak exercise, the current bit told you whether to extend the streak. Here the decision uses a pair of values. A drop ends a run, and the value after the drop starts a run of its own.\n\n**Examples**\n\n```text\nnums = [4, 4, 1, 3, 3]\nOutput = [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]]\n```\n\n```text\nnums = [5, 3, 0]\nOutput = [[1, 1, 1], [1, 1, 1]]\n```",n=[{title:"Fill the ending and starting lengths",intuition:"At the second 4 in [4, 4, 1], the ending run has length 2. At the 1 it falls back to 1. Looking the other way, the run starting at the first 4 reaches the second 4 and stops before the 1. The same adjacent comparison answers both questions.",approach:"Initialize both tables to ones. Scan forward so the ending length at the previous index is ready. Then scan backward so the starting length at the next index is ready. In both passes, compare the earlier value with the later value in their original order.",hints:["If the pair before index i is in order, how much of the run ending at i − 1 can you keep?","To fill right[i], which starting length do you need first? Compare nums[i] with nums[i + 1] even though the loop moves backward."],code:`function solve(nums) {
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
    Return the two lists in ending, starting order.`},walkthrough:`nums = [4, 4, 1, 3, 3]. Initially every length is 1.
Forward: 4 ≤ 4 sets left[1] = 2. The drop 4 → 1 leaves left[2] = 1. The rise to 3 and the equal 3 extend that run to 2 and then 3.
Backward: start with right[4] = 1. The equal 3 gives right[3] = 2, and 1 ≤ 3 gives right[2] = 3. The drop keeps right[1] = 1. The equal 4 gives right[0] = 2.
Return [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]].`,pythonWalkthrough:`nums = [4, 4, 1, 3, 3]. The list left starts as five ones.
range(1, 5) visits indices 1, 2, 3, 4. Their ending lengths are 2, 1, 2, 3. Thus left = [1, 2, 1, 2, 3].
range(3, -1, -1) visits indices 3, 2, 1, 0. The equal 3s extend to 2, the 1 before them extends to 3, the 4 before that 1 stays at 1, and the leading 4 extends to 2.
Return [left, right] with right = [2, 1, 3, 2, 1].`,explanation:"Any run ending at i with length greater than 1 must include the pair at i − 1 and i. If that pair is in order, appending nums[i] to the longest preceding run gives the longest possible ending run. If the pair drops, only nums[i] can remain. Apply the same argument to the pair at i and i + 1 for starting lengths.",timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"number of values in nums; each of the two returned tables has n entries"},example:`nums = [4, 4, 1, 3, 3]
Output = [[1, 2, 1, 2, 3], [2, 1, 3, 2, 1]]`}],t=[{args:[[4,4,1,3,3]],want:[[1,2,1,2,3],[2,1,3,2,1]]},{args:[[5,3,0]],want:[[1,1,1],[1,1,1]]},{args:[[]],want:[[],[]]},{args:[[-8]],want:[[1],[1]]},{args:[[-3,-1,-1,2]],want:[[1,2,3,4],[4,3,2,1]]},{args:[[0,3,-2,-1,4,-5]],want:[[1,2,1,2,3,1],[2,1,3,2,1,1]]}],i={question:"In the binary lessons a zero reset the state to 0. Now the input is [5, 2, 2]. When the value drops, what length still survives? Explain what to compare in each direction, including the equal pair.",answer:"Each single value already forms a non-decreasing run, so a drop leaves length 1. Moving forward, extend if the previous value is at most the current one. Moving backward, extend if the current value is at most the next one. The two tables here are [1, 1, 2] and [1, 2, 1]."},a={descriptionMarkdown:e,solutions:n,cases:t,designCheck:i};export{t as cases,a as default,e as descriptionMarkdown,i as designCheck,n as solutions};
