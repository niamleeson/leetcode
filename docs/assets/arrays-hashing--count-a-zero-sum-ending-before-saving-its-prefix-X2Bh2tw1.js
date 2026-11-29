const e="The current prefix sum is zero and the desired subarray sum is zero. The new boundary has not been recorded yet. Given the number of earlier zero-prefix boundaries (including the empty boundary), return [new nonempty ranges ending here, updated zero-prefix count].\n\n**Examples**\n\n```text\nearlierZeros = 1\nOutput = [1, 2]\n```\n\n```text\nearlierZeros = 2\nOutput = [2, 3]\n```",r=[{title:"Count a zero-sum ending before saving its prefix",intuition:"Two equal prefix sums enclose a zero-sum range when the earlier boundary is strictly earlier.",approach:"Use the stored count first, then increase it for the next position.",hints:["Saving the new boundary too soon counts the empty range ending at itself."],code:`function solve(earlierZeros) {
    return [earlierZeros, earlierZeros + 1];
}`,pythonCode:`def solve(earlierZeros):
    return [earlierZeros,earlierZeros+1]`,englishPseudocode:{javascript:`FUNCTION process a zero prefix boundary
    Count a range for each earlier boundary with total zero
    After counting, remember this new boundary for the future
    Return the ranges gained and the updated boundary count`,python:`FUNCTION process a zero prefix boundary
    Count a range for each earlier boundary with total zero
    After counting, remember this new boundary for the future
    Return the ranges gained and the updated boundary count`},walkthrough:`1. Before reading the first zero in [0,0], the empty prefix is the one earlier zero boundary.
2. The first zero ends one nonempty range. Saving its boundary brings the count to two.
3. Return [1,2]. The second zero would then add two ranges.`,pythonWalkthrough:`1. Before reading the first zero in [0,0], the empty prefix is the one earlier zero boundary.
2. The first zero ends one nonempty range. Saving its boundary brings the count to two.
3. Return [1,2]. The second zero would then add two ranges.`,explanation:"Seeding the empty prefix once also allows a valid subarray to start at the first array entry.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`earlierZeros = 1
Output = [1, 2]`}],n=[{args:[1],want:[1,2]},{args:[2],want:[2,3]}],t={descriptionMarkdown:e,solutions:r,cases:n};export{n as cases,t as default,e as descriptionMarkdown,r as solutions};
