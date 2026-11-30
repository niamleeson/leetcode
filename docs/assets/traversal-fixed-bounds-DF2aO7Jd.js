const t=`Count subarrays whose minimum is minK and maximum is maxK.

**Examples**

\`\`\`text
nums = [1, 3, 5, 2, 7, 5]
minK = 1
maxK = 5
Output = 2
\`\`\`

\`\`\`text
nums = [2, 2, 2]
minK = 2
maxK = 2
Output = 6
\`\`\``,e=[{title:"Count valid starts at each right endpoint",intuition:"The latest forbidden index is an exclusive lower bound on the start. The earlier of the two required hits is an inclusive upper bound. Their distance counts the permitted starts.",approach:"Update the last forbidden position and both last required positions. For each endpoint, add the size of the interval of starts that satisfies all three conditions.",hints:["Can an occurrence from before the latest forbidden value still help?"],code:`function countSubarrays(nums, minK, maxK) {
    let low = -1;
    let high = -1;
    let bad = -1;
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        if (x < minK || x > maxK) bad = i;
        if (x === minK) low = i;
        if (x === maxK) high = i;
        total += Math.max(0, Math.min(low, high) - bad);
    }
    return total;
}`,pythonCode:`class Solution:
    def countSubarrays(self, nums, minK, maxK):
        low = high = bad = -1
        total = 0
        for i, x in enumerate(nums):
            if x < minK or x > maxK:
                bad = i
            if x == minK:
                low = i
            if x == maxK:
                high = i
            total += max(0, min(low, high) - bad)
        return total`,englishPseudocode:{javascript:`FUNCTION count valid starts at each right endpoint
    Mark both required values and the most recent forbidden value as unseen
    Start the total at zero
    Visit each value with its index
        If the value is outside the allowed range, move the barrier here
        If the value is the minimum, remember its position
        If the value is the maximum, remember its position too
        Count starts after the barrier that still include both required positions
        Add this count, using zero if no start works
    Return the total over all endpoints`,python:`FUNCTION count valid starts at each right endpoint
    Mark both required values and the most recent forbidden value as unseen
    Start the total at zero
    Visit each value with its index
        If the value is outside the allowed range, move the barrier here
        If the value is the minimum, remember its position
        If the value is the maximum, remember its position too
        Count starts after the barrier that still include both required positions
        Add this count, using zero if no start works
    Return the total over all endpoints`},explanation:"The barrier excludes every start whose slice contains a forbidden value. The earlier required hit excludes starts that miss a bound. When the interval is empty, this endpoint contributes zero.",walkthrough:"For [1,3,5,2,7,5] with bounds 1 and 5, begin with low=high=bad=-1. At 0, low=0 but high is unseen: add 0. At 1 nothing changes: add 0. At 2, high=2 and start 0 works: add 1. At 3 the same start still works: add 1. At 4, 7 moves bad to 4: add 0. At 5, high=5 but low=0 lies before bad: add 0. Return 2.",pythonWalkthrough:"For [1,3,5,2,7,5] with bounds 1 and 5, begin with low=high=bad=-1. At 0, low=0 but high is unseen: add 0. At 1 nothing changes: add 0. At 2, high=2 and start 0 works: add 1. At 3 the same start still works: add 1. At 4, 7 moves bad to 4: add 0. At 5, high=5 but low=0 lies before bad: add 0. Return 2.",example:`nums = [1, 3, 5, 2, 7, 5]
minK = 1
maxK = 5
Output = 2`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of values in the input"}}],n=[{args:[[1,3,5,2,7,5],1,5],want:2},{args:[[2,2,2],2,2],want:6},{args:[[1,9,5],1,5],want:0},{args:[[5,1,5],1,5],want:3}],i="countSubarrays",a={descriptionMarkdown:t,solutions:e,cases:n,entryPoint:i};export{n as cases,a as default,t as descriptionMarkdown,i as entryPoint,e as solutions};
