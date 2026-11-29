const t=`Given strictly increasing integers, valid distinct endpoints left and right, and a target, make one pair-search decision. Return the endpoints unchanged on an exact match. Otherwise move only the endpoint that the sum rules out.

**Examples**

\`\`\`text
nums = [1, 3, 8, 12]
left = 0
right = 3
target = 15
Output = [1, 3]
\`\`\`

\`\`\`text
nums = [1, 3, 8, 12]
left = 0
right = 3
target = 8
Output = [0, 2]
\`\`\`

\`\`\`text
nums = [1, 3]
left = 0
right = 1
target = 4
Output = [0, 1]
\`\`\``,e=[{title:"Move one sorted pair pointer",intuition:"A low sum already uses the largest partner available for the left endpoint. A high sum already uses the smallest partner available for the right endpoint.",approach:"Add the two endpoint values. Keep both on a match and return the resulting endpoints.",hints:["If the sum is too small, would a smaller right partner help?"],code:`function solve(nums, left, right, target) {
    const total = nums[left] + nums[right];
    if (total < target) {
        left += 1;
    } else {
        if (total > target) {
            right -= 1;
        }
    }
    return [left, right];
}`,pythonCode:`def solve(nums, left, right, target):
    total = nums[left] + nums[right]
    if total < target:
        left += 1
    elif total > target:
        right -= 1
    return [left, right]`,englishPseudocode:{javascript:`FUNCTION move one sorted pair pointer
    Add the two endpoint values
    If the pair falls short, discard the left endpoint
    If the pair overshoots, discard the right endpoint
    Keep both on a match and return the resulting endpoints`,python:`FUNCTION move one sorted pair pointer
    Add the two endpoint values
    If the pair falls short, discard the left endpoint
    If the pair overshoots, discard the right endpoint
    Keep both on a match and return the resulting endpoints`},walkthrough:`For [1, 3, 8, 12] with endpoints 0 and 3, the sum is 13.
The target is 15. Even the largest partner could not make 1 large enough.
Move left to 1 and return [1, 3].`,pythonWalkthrough:`For [1, 3, 8, 12] with endpoints 0 and 3, the sum is 13.
The target is 15. Even the largest partner could not make 1 large enough.
Move left to 1 and return [1, 3].`,explanation:"Discarding one endpoint eliminates every pair that uses it within the current range, while preserving any possible solution.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [1, 3, 8, 12]
left = 0
right = 3
target = 15
Output = [1, 3]`}],n=[{args:[[1,3,8,12],0,3,15],want:[1,3]},{args:[[1,3,8,12],0,3,8],want:[0,2]},{args:[[1,3],0,1,4],want:[0,1]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
