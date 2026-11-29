const e="Home placement has finished: each present value v from 1 through the array length occupies index v−1. Return the smallest missing positive. Other slots may contain duplicates or out-of-range values.\n\n**Examples**\n\n```text\nnums = [1, -1, 3]\nOutput = 2\n```\n\n```text\nnums = [1, 2, 3]\nOutput = 4\n```",n=[{title:"Read the missing positive from occupied homes",intuition:"Once every present in-range number is home, a mismatched home proves that its owner is absent.",approach:"Scan home slots in numerical order and stop at the first mismatch.",hints:["If every position matches, what number has no home at all?"],code:`function solve(nums) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== i + 1) {
            return i + 1;
        }
    }
    return nums.length + 1;
}`,pythonCode:`def solve(nums):
    for i in range(len(nums)):
        if nums[i] != i+1:
            return i+1
    return len(nums)+1`,englishPseudocode:{javascript:`FUNCTION read missing positive homes
    Visit homes in increasing positive-value order
    If a home lacks its expected number, return that number immediately
    If every home is correct, return the number after the final home`,python:`FUNCTION read missing positive homes
    Visit homes in increasing positive-value order
    If a home lacks its expected number, return that number immediately
    If every home is correct, return the number after the final home`},walkthrough:`1. The placed array [1,-1,3] has 1 at its first home.
2. The next home belongs to 2 but contains −1.
3. Return 2.`,pythonWalkthrough:`1. The placed array [1,-1,3] has 1 at its first home.
2. The next home belongs to 2 but contains −1.
3. Return 2.`,explanation:"Using the array as the presence table makes a separate set unnecessary after placement.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`nums = [1, -1, 3]
Output = 2`}],t=[{args:[[1,-1,3]],want:2},{args:[[1,2,3]],want:4}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
