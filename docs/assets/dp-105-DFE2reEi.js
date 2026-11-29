const e=`Apply the previous decision across [4, -8, 3]. Track both the best ending at the current value and the best anywhere so far.

The input array contains at least one integer.

**Examples**

\`\`\`text
nums = [4, -8, 3]
Output = 4
\`\`\`

\`\`\`text
nums = [1, 3, -2, 5]
Output = 7
\`\`\`

\`\`\`text
nums = [-2]
Output = -2
\`\`\``,n=[{title:"Find the best sum anywhere",intuition:"The ending sum must include the current value. The overall best can come from an earlier position, so keep it separately.",approach:"Maintain a local best that ends at the current position and a separate record of the largest local best seen anywhere.",hints:["Can the best stretch finish before the last position?"],code:`function solve(nums) {
    let ending = nums[0];
    let best = ending;
    for (let i = 1; i < nums.length; i++) {
        ending = Math.max(nums[i], ending + nums[i]);
        best = Math.max(best, ending);
    }
    return best;
}`,pythonCode:`def solve(nums):
    ending = nums[0]
    best = ending
    for i in range(1, len(nums)):
        ending = max(nums[i], ending + nums[i])
        best = max(best, ending)
    return best`,englishPseudocode:{javascript:`FUNCTION find the largest contiguous sum anywhere
    Use the first value as the first ending sum and overall best
    For each later value:
        Choose whether to start a new stretch or extend the previous one
        Keep the highest ending sum seen at any position
    Return the overall best`,python:`FUNCTION find the largest contiguous sum anywhere
    Use the first value as the first ending sum and overall best
    For each later value:
        Choose whether to start a new stretch or extend the previous one
        Keep the highest ending sum seen at any position
    Return the overall best`},walkthrough:`1. At 4 the ending sum and best are both 4.
2. At -8, extending gives -4, better than restarting at -8. Best stays 4.
3. At 3, restarting gives 3, better than extending to -1. Best stays 4.
4. Return 4.`,pythonWalkthrough:`1. At 4 the ending sum and best are both 4.
2. At -8, extending gives -4, better than restarting at -8. Best stays 4.
3. At 3, restarting gives 3, better than extending to -1. Best stays 4.
4. Return 4.`,explanation:"The current ending may decrease or become negative while the overall record stays unchanged. Returning only the last ending would overlook earlier winners.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input values."},example:`nums = [4, -8, 3]
Output = 4`}],t=[{args:[[4,-8,3]],want:4},{args:[[1,3,-2,5]],want:7},{args:[[-2]],want:-2}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
