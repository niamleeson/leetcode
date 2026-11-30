const t="Sum the squares of values whose one-based positions divide the array length.\n\n**Examples**\n\n```text\nnums = [2, 3, 5, 4]\nOutput = 29\n```\n\n```text\nnums = [3]\nOutput = 9\n```",n=[{title:"Add the squares at qualifying positions",intuition:"The condition is about the position. The square is taken from the element stored there.",approach:"Visit each value with its one-based position. Add its square only when the position divides the length.",hints:["For a four-element row, which of positions 1, 2, 3 and 4 are divisors?"],code:`function sumOfSquares(nums) {
    const n = nums.length;
    let total = 0;
    for (let i = 0; i < n; i++) {
        if (n % (i + 1) === 0) total += nums[i] * nums[i];
    }
    return total;
}`,pythonCode:`class Solution:
    def sumOfSquares(self, nums):
        n = len(nums)
        total = 0
        for pos, x in enumerate(nums, 1):
            if n % pos == 0:
                total += x * x
        return total`,englishPseudocode:{javascript:`FUNCTION add the squares at qualifying positions
    Start with zero total
    Visit each value with its position counted from one
        If the position divides the length evenly, add the square of the value
    Return the total`,python:`FUNCTION add the squares at qualifying positions
    Start with zero total
    Visit each value with its position counted from one
        If the position divides the length evenly, add the square of the value
    Return the total`},explanation:"Every position is examined once. A nondividing position contributes nothing even if its value would divide the length.",walkthrough:"For [2,3,5,4], the length is 4. Position 1 adds 4, position 2 adds 9, position 3 adds nothing, and position 4 adds 16. The total is 29.",pythonWalkthrough:"For [2,3,5,4], the length is 4. Position 1 adds 4, position 2 adds 9, position 3 adds nothing, and position 4 adds 16. The total is 29.",example:`nums = [2, 3, 5, 4]
Output = 29`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of values"}}],e=[{args:[[2,3,5,4]],want:29},{args:[[3]],want:9}],i="sumOfSquares",o={descriptionMarkdown:t,solutions:n,cases:e,entryPoint:i};export{e as cases,o as default,t as descriptionMarkdown,i as entryPoint,n as solutions};
