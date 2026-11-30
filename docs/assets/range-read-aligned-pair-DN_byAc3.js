const n=`The first n entries of nums form one row, and the last n entries form another. Return the two values at position i within their own rows, first row first. Assume len(nums) = 2n and 0 ≤ i < n.

**Examples**

\`\`\`text
nums = [2, 5, 1, 3, 4, 7]
n = 3
i = 1
Output = [5, 4]
\`\`\`

\`\`\`text
nums = [8, 9]
n = 1
i = 0
Output = [8, 9]
\`\`\``,t=[{title:"Read one pair from two packed halves",intuition:"The two positions you used for writing in Concatenation of Array can also be used for reading.",hints:["Where does the second row begin when its half has three entries?"],approach:"Read one value at i and its partner one full half later. Keep the first-row value first.",code:`function solve(nums, n, i) {
    return [nums[i], nums[n + i]];
}`,pythonCode:`def solve(nums, n, i):
    return [nums[i], nums[n + i]]`,englishPseudocode:{javascript:`FUNCTION read a pair
    Read the value at the given position in the first half
    Read its partner at the same position in the second half
    Return the two values in that order`,python:`FUNCTION read a pair
    Read the value at the given position in the first half
    Read its partner at the same position in the second half
    Return the two values in that order`},walkthrough:"Take nums = [2, 5, 1 | 3, 4, 7], n = 3 and i = 1. First-half slot 1 contains 5. The second half starts at 3, so read global slot 4 for its partner, 4. Return [5, 4].",pythonWalkthrough:"Take nums = [2, 5, 1 | 3, 4, 7], n = 3 and i = 1. First-half slot 1 contains 5. The second half starts at 3, so read global slot 4 for its partner, 4. Return [5, 4].",explanation:"Moving one half-length changes which half you read while preserving the position within it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 5, 1, 3, 4, 7]
n = 3
i = 1
Output = [5, 4]`}],e=[{args:[[2,5,1,3,4,7],3,1],want:[5,4]},{args:[[8,9],1,0],want:[8,9]},{args:[[2,5,1,3,4,7],3,2],want:[1,7]}],a={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,a as default,n as descriptionMarkdown,t as solutions};
