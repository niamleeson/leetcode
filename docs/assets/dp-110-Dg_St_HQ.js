const e="Apply the ending-here rule at every position in [3, 1, 2, 4]. Return the longest length anywhere, three.\n\n**Examples**\n\n```text\nnums = [3, 1, 2, 4]\nOutput = 3\n```\n\n```text\nnums = [2, 2]\nOutput = 1\n```\n\n```text\nnums = []\nOutput = 0\n```",n=[{title:"Longest increasing subsequence",intuition:"Every increasing subsequence has a final position. At that position, its previous position must contain a smaller value.",approach:"For each ending, scan positions to its left. Update its length whenever an increasing extension is better.",hints:["What answer would you save separately for every possible final position?"],code:`function solve(nums) {
    let best = 0;
    let lengths = Array(nums.length).fill(1);
    for (let i = 0; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                lengths[i] = Math.max(lengths[i], lengths[j] + 1);
            }
        }
        best = Math.max(best, lengths[i]);
    }
    return best;
}`,pythonCode:`def solve(nums):
    best = 0
    lengths = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                lengths[i] = max(lengths[i], lengths[j] + 1)
        best = max(best, lengths[i])
    return best`,englishPseudocode:{javascript:`FUNCTION find the longest strictly increasing subsequence length
    Give each position length one for its own value
    For each position in order:
        Try extending every strictly smaller earlier ending
        Save the best extension at this position and update the overall best
    Return the overall best length`,python:`FUNCTION find the longest strictly increasing subsequence length
    Give each position length one for its own value
    For each position in order:
        Try extending every strictly smaller earlier ending
        Save the best extension at this position and update the overall best
    Return the overall best length`},walkthrough:`1. At 3 the best ending length is 1.
2. At 1 no earlier value is smaller, so its length is 1.
3. At 2 use the earlier 1 for length 2.
4. At 4 the earlier 3 and 1 offer length 2, while the earlier 2 offers 3.
5. The lengths are [1,1,2,3]. Return 3.`,pythonWalkthrough:`1. At 3 the best ending length is 1.
2. At 1 no earlier value is smaller, so its length is 1.
3. At 2 use the earlier 1 for length 2.
4. At 4 the earlier 3 and 1 offer length 2, while the earlier 2 offers 3.
5. The lengths are [1,1,2,3]. Return 3.`,explanation:"The longest sequence may end before the final position, so take the best among all ending lengths.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"Number of input values."},example:`nums = [3, 1, 2, 4]
Output = 3`}],t=[{args:[[3,1,2,4]],want:3},{args:[[2,2]],want:1},{args:[[]],want:0}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
