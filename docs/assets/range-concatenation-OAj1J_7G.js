const n="Given nums, return two consecutive copies of nums. Keep the order within each copy.\n\n**Examples**\n\n```text\nnums = [1, 2, 1]\nOutput = [1, 2, 1, 1, 2, 1]\n```\n\n```text\nnums = [7]\nOutput = [7, 7]\n```",t=[{title:"Copy each position into both halves",intuition:"You already filled both copies of one position. Visit each input position and repeat exactly those two writes.",hints:["Which two output slots get the value read from the last input position?"],approach:"Reserve space for both copies. For every original position, read its value and write it at the corresponding position in each half.",code:`var getConcatenation = function(nums) {
    const n = nums.length;
    const out = new Array(2 * n);
    for (let i = 0; i < n; i++) {
        out[i] = nums[i];
        out[n + i] = nums[i];
    }
    return out;
};`,pythonCode:`class Solution:
    def getConcatenation(self, nums):
        n = len(nums)
        out = [0] * (2 * n)
        for i in range(n):
            out[i] = nums[i]
            out[n + i] = nums[i]
        return out`,englishPseudocode:{javascript:`FUNCTION concatenate an array
    Reserve room for two copies
    For each original position, from first to last:
        Copy its value into the corresponding slot of the first half
        Copy the same value into the corresponding slot of the second half
    Return the completed row`,python:`FUNCTION concatenate an array
    Reserve room for two copies
    For each original position, from first to last:
        Copy its value into the corresponding slot of the first half
        Copy the same value into the corresponding slot of the second half
    Return the completed row`},walkthrough:`nums = [1, 2, 1]. Reserve six slots.
i = 0: write 1 at 0 and 3 → [1, _, _, 1, _, _].
i = 1: write 2 at 1 and 4 → [1, 2, _, 1, 2, _].
i = 2: write 1 at 2 and 5 → [1, 2, 1, 1, 2, 1]. All three input positions have been visited. Return the row.`,pythonWalkthrough:`nums = [1, 2, 1]. Reserve six slots.
i = 0: write 1 at 0 and 3 → [1, _, _, 1, _, _].
i = 1: write 2 at 1 and 4 → [1, 2, _, 1, 2, _].
i = 2: write 1 at 2 and 5 → [1, 2, 1, 1, 2, 1]. All three input positions have been visited. Return the row.`,explanation:"Each original position writes to a different slot in each half. Every output slot is filled exactly once.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of input values"},example:`nums = [1, 2, 1]
Output = [1, 2, 1, 1, 2, 1]`}],e=[{args:[[1,2,1]],want:[1,2,1,1,2,1]},{args:[[7]],want:[7,7]},{args:[[8,3]],want:[8,3,8,3]}],o="getConcatenation",i={descriptionMarkdown:n,solutions:t,cases:e,entryPoint:o};export{e as cases,i as default,n as descriptionMarkdown,o as entryPoint,t as solutions};
