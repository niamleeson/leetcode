const n="Return the minimum in every two-neighbor window of an integer list, in order of its starting position. A list shorter than two has no windows.\n\n**Examples**\n\n```text\nnums = [5, 3, 4, 2]\nOutput = [3, 3, 2]\n```\n\n```text\nnums = [4]\nOutput = []\n```",e=[{title:"Save the smaller reading in each adjacent pair",intuition:"Keeping the result at its starting position lets a later query look up a whole two-cell block.",hints:["Does the last index have a partner on its right?"],approach:"Compare each reading with its immediate successor whenever both exist.",explanation:"The last valid pair starts one position before the final reading.",code:`function solve(nums) {
    const minima = [];
    for (let i = 0; i + 1 < nums.length; i++) {
        minima.push(Math.min(nums[i], nums[i + 1]));
    }
    return minima;
}`,pythonCode:`def solve(nums):
    return [min(nums[i], nums[i + 1]) for i in range(len(nums) - 1)]`,englishPseudocode:{javascript:`FUNCTION save the smaller reading in each adjacent pair
    For every start with a right neighbor:
        Save the smaller reading in that pair
    Return the saved minima in order`,python:`FUNCTION save the smaller reading in each adjacent pair
    For every start with a right neighbor:
        Save the smaller reading in that pair
    Return the saved minima in order`},walkthrough:"For [5,3,4,2], the pairs [5,3], [3,4], [4,2] contribute 3, 3, 2. Return [3,3,2].",pythonWalkthrough:"For [5,3,4,2], the pairs [5,3], [3,4], [4,2] contribute 3, 3, 2. Return [3,3,2].",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of readings, including output space for the minima"},example:`nums = [5, 3, 4, 2]
Output = [3, 3, 2]`}],t=[{args:[[5,3,4,2]],want:[3,3,2]},{args:[[4]],want:[]}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
