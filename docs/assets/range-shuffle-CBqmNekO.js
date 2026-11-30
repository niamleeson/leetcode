const n=`The input holds two halves of length n. Return their entries interleaved, taking one from the first half and then one from the second.

**Examples**

\`\`\`text
nums = [2, 5, 1, 3, 4, 7]
n = 3
Output = [2, 3, 5, 4, 1, 7]
\`\`\`

\`\`\`text
nums = [8, 9]
n = 1
Output = [8, 9]
\`\`\``,e=[{title:"Interleave corresponding positions",intuition:"The last two exercises give you one complete iteration: find a pair and append it in order. There are n pairs.",hints:["If the input has six entries, why are there only three iterations?"],approach:"Visit each position within the first half. Read its pair and append the first-half value followed by the second-half value.",code:`var shuffle = function(nums, n) {
    const out = [];
    for (let i = 0; i < n; i++) {
        out.push(nums[i]);
        out.push(nums[n + i]);
    }
    return out;
};`,pythonCode:`class Solution:
    def shuffle(self, nums, n):
        out = []
        for i in range(n):
            out.append(nums[i])
            out.append(nums[n + i])
        return out`,englishPseudocode:{javascript:`FUNCTION shuffle the array
    Start an empty result
    For each position in the first half:
        Append its value
        Append its partner from the second half
    Return the interleaved values`,python:`FUNCTION shuffle the array
    Start an empty result
    For each position in the first half:
        Append its value
        Append its partner from the second half
    Return the interleaved values`},walkthrough:`nums = [2, 5, 1 | 3, 4, 7], n = 3.
i = 0: read slots 0 and 3; append 2 and 3 → [2, 3].
i = 1: read slots 1 and 4; append 5 and 4 → [2, 3, 5, 4].
i = 2: read slots 2 and 5; append 1 and 7 → [2, 3, 5, 4, 1, 7]. All pairs are present. Return the result.`,pythonWalkthrough:`nums = [2, 5, 1 | 3, 4, 7], n = 3.
i = 0: read slots 0 and 3; append 2 and 3 → [2, 3].
i = 1: read slots 1 and 4; append 5 and 4 → [2, 3, 5, 4].
i = 2: read slots 2 and 5; append 1 and 7 → [2, 3, 5, 4, 1, 7]. All pairs are present. Return the result.`,explanation:"Increasing the first-half position visits every pair once. Appending the partner immediately keeps the two values adjacent.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of pairs, or half the length of the input"},example:`nums = [2, 5, 1, 3, 4, 7]
n = 3
Output = [2, 3, 5, 4, 1, 7]`}],t=[{args:[[2,5,1,3,4,7],3],want:[2,3,5,4,1,7]},{args:[[8,9],1],want:[8,9]},{args:[[1,1,2,2],2],want:[1,2,1,2]}],a="shuffle",s={descriptionMarkdown:n,solutions:e,cases:t,entryPoint:a};export{t as cases,s as default,n as descriptionMarkdown,a as entryPoint,e as solutions};
