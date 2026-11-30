const e="Given a sorted array nums, return the larger of its positive and negative counts.\n\n**Examples**\n\n```text\nnums = [-2, 0, 3, 4]\nOutput = 2\n```\n\n```text\nnums = [0, 0]\nOutput = 0\n```",n=[{title:"Keep the larger sign count",intuition:"A pair of running counts captures every contribution in one scan.",approach:"Scan the row once and tally strictly negative and strictly positive values separately. Return the greater tally.",hints:["Does zero pass either strict comparison?"],code:`function maximumCount(nums) {
    let neg = 0;
    let pos = 0;
    for (const x of nums) {
        if (x < 0) neg++;
        if (x > 0) pos++;
    }
    return Math.max(neg, pos);
}`,pythonCode:`class Solution:
    def maximumCount(self, nums):
        neg = pos = 0
        for x in nums:
            if x < 0:
                neg += 1
            if x > 0:
                pos += 1
        return max(neg, pos)`,englishPseudocode:{javascript:`FUNCTION keep the larger sign count
    Start both sign counts at zero
    Visit every value
        If it is negative, increase the negative count
        If it is positive, increase the positive count
    Return the larger count`,python:`FUNCTION keep the larger sign count
    Start both sign counts at zero
    Visit every value
        If it is negative, increase the negative count
        If it is positive, increase the positive count
    Return the larger count`},explanation:"Every nonzero value contributes exactly once. The two counts also work when the entire row consists of zeros.",walkthrough:"For [-2,0,3,4], start at [0,0]. The -2 gives [1,0]. Zero leaves [1,0]. The 3 gives [1,1], and the 4 gives [1,2]. The larger count is 2.",pythonWalkthrough:"For [-2,0,3,4], start at [0,0]. The -2 gives [1,0]. Zero leaves [1,0]. The 3 gives [1,1], and the 4 gives [1,2]. The larger count is 2.",example:`nums = [-2, 0, 3, 4]
Output = 2`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of values"}}],t=[{args:[[-2,0,3,4]],want:2},{args:[[0,0]],want:0},{args:[[-3,-2,-1]],want:3}],s="maximumCount",o={descriptionMarkdown:e,solutions:n,cases:t,entryPoint:s};export{t as cases,o as default,e as descriptionMarkdown,s as entryPoint,n as solutions};
