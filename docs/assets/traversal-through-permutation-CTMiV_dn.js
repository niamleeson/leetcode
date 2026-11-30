const t="Given a zero-based permutation nums, return a row containing nums[nums[i]] for each original index i.\n\n**Examples**\n\n```text\nnums = [2, 0, 1]\nOutput = [1, 2, 0]\n```\n\n```text\nnums = [0]\nOutput = [0]\n```",n=[{title:"Follow two lookups from each slot",intuition:"Reading the values in order performs the first lookup for every slot. Each value then points to the second lookup.",approach:"Visit the stored destination indices in input order. Look up each destination’s value and append it to a fresh output row.",hints:["Why keep the original row available until all lookups finish?"],code:`function buildArray(nums) {
    const out = [];
    for (const i of nums) {
        out.push(nums[i]);
    }
    return out;
}`,pythonCode:`class Solution:
    def buildArray(self, nums):
        out = []
        for i in nums:
            out.append(nums[i])
        return out`,englishPseudocode:{javascript:`FUNCTION follow two lookups from each slot
    Start an empty result
    For every destination stored in the original row, in order
        Read the value at that destination and append it
    Return the completed row`,python:`FUNCTION follow two lookups from each slot
    Start an empty result
    For every destination stored in the original row, in order
        Read the value at that destination and append it
    Return the completed row`},explanation:"A separate output preserves the original destinations for later lookups. The scan order preserves the required output indices.",walkthrough:"For [2,0,1], the first destination is 2, giving 1. Destination 0 gives 2. Destination 1 gives 0. Return [1,2,0].",pythonWalkthrough:"For [2,0,1], the first destination is 2, giving 1. Destination 0 gives 2. Destination 1 gives 0. Return [1,2,0].",example:`nums = [2, 0, 1]
Output = [1, 2, 0]`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of entries, including N entries in the returned row"}}],e=[{args:[[2,0,1]],want:[1,2,0]},{args:[[0]],want:[0]},{args:[[1,0]],want:[0,1]}],o="buildArray",i={descriptionMarkdown:t,solutions:n,cases:e,entryPoint:o};export{e as cases,i as default,t as descriptionMarkdown,o as entryPoint,n as solutions};
