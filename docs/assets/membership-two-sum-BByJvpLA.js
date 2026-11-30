const e=`Return the indices of two distinct input positions whose values sum to target. Exactly one valid pair exists.

**Examples**

\`\`\`text
nums = [2, 7, 11, 15]
target = 9
Output = [0, 1]
\`\`\`

\`\`\`text
nums = [3, 3]
target = 6
Output = [0, 1]
\`\`\``,t=[{title:"Look up the missing value before recording this position",intuition:"The current value determines the missing value. A map of earlier positions tells you exactly where to find its partner.",hints:["For [3, 3] with target 6, why must the first lookup fail and the second succeed?"],approach:"At each position, look up the needed complement among earlier prices. If absent, save this value and its index for later positions.",code:`var twoSum = function(nums, target) {
    const positions = new Map();
    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];
        if (positions.has(needed)) {
            return [positions.get(needed), i];
        }
        positions.set(nums[i], i);
    }
};`,pythonCode:`class Solution:
    def twoSum(self, nums, target):
        positions = {}
        for i, num in enumerate(nums):
            needed = target - num
            if needed in positions:
                return [positions[needed], i]
            positions[num] = i`,englishPseudocode:{javascript:`FUNCTION find two positions with the target sum
    Start with no earlier positions
    For each value and its position:
        Work out which other value would complete the target
        If that value was seen earlier:
            Return its saved position and this position
        Save the current position under the current value`,python:`FUNCTION find two positions with the target sum
    Start with no earlier positions
    For each value and its position:
        Work out which other value would complete the target
        If that value was seen earlier:
            Return its saved position and this position
        Save the current position under the current value`},walkthrough:`For nums [2, 7, 11, 15] and target 9:
i = 0, value 2: need 7; no earlier values. Save 2 → 0.
i = 1, value 7: need 2; it was at position 0. Return [0, 1]. The solution is complete, so 11 and 15 are never read.`,pythonWalkthrough:`For nums [2, 7, 11, 15] and target 9:
i = 0, value 2: need 7; no earlier values. Save 2 → 0.
i = 1, value 7: need 2; it was at position 0. Return [0, 1]. The solution is complete, so 11 and 15 are never read.`,explanation:"Only earlier positions enter the map. A returned pair therefore has distinct indices, even when its two values are equal. The problem guarantees a pair will be found. Time is expected linear.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of input values"},example:`nums = [2, 7, 11, 15]
target = 9
Output = [0, 1]`}],n=[{args:[[2,7,11,15],9],want:[0,1]},{args:[[3,3],6],want:[0,1]},{args:[[3,2,4],6],want:[1,2]}],i="twoSum",o={descriptionMarkdown:e,solutions:t,cases:n,entryPoint:i};export{n as cases,o as default,e as descriptionMarkdown,i as entryPoint,t as solutions};
