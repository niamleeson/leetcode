const e="An arithmetic run is a contiguous stretch whose consecutive differences are equal. Write `solve(nums)` to return `[ending, starting]`. At index i, `ending[i]` counts the values in the longest unchanged arithmetic run ending there. `starting[i]` counts the values in the longest one starting there. Both output arrays follow the original index order.\n\nValues may rise, fall, or stay equal. A singleton has length 1. Any pair has length 2. Return two empty arrays for an empty input.\n\n**Examples**\n\n```text\nnums = [11, 8, 5, 7, 9]\nOutput = [[1, 2, 3, 2, 3], [3, 2, 3, 2, 1]]\n```\n\n```text\nnums = [4, 4, 4, 9]\nOutput = [[1, 2, 3, 2], [3, 2, 2, 1]]\n```",t=[{title:"Build tables for arithmetic runs",intuition:"A binary streak breaks when it meets a zero. An arithmetic run breaks when its step changes. The last two values still form a new pair, so the length at that boundary becomes 2. Identical neighbors have step 0 and can form a run of any length.",approach:"Initialize each length to 1. Scan forward and compare the latest step with the previous step. If they match, add one to the saved ending length. Otherwise save 2 for the latest pair. Scan backward to build starting lengths with the same rule. Read differences as later value minus earlier value in both scans.",hints:["How many values form an arithmetic run before you have two differences to compare?","When the last two differences match, which already-computed entry holds the number of earlier values you can keep?","To compute a starting length at i, which index must be ready first?"],explanation:"If the two most recent differences agree, the entire run ending one position earlier has the required step. Appending the current value gives the longest run ending here. If the differences disagree, any stretch of three or more ending here would contain both steps, leaving only the final pair. The backward pass uses the same argument with the first two steps of a run. Saving each answer avoids measuring overlapping runs from scratch at every index.",code:`function solve(nums) {
    const n = nums.length;
    const ending = Array(n).fill(1);
    const starting = Array(n).fill(1);
    for (let i = 1; i < n; i++) {
        const step = nums[i] - nums[i - 1];
        const continues = i >= 2 && nums[i - 1] - nums[i - 2] === step;
        ending[i] = continues ? ending[i - 1] + 1 : 2;
    }
    for (let i = n - 2; i >= 0; i--) {
        const step = nums[i + 1] - nums[i];
        const continues = i + 2 < n && nums[i + 2] - nums[i + 1] === step;
        starting[i] = continues ? starting[i + 1] + 1 : 2;
    }
    return [ending, starting];
}`,pythonCode:`def solve(nums):
    n = len(nums)
    ending = [1] * n
    starting = [1] * n
    for i in range(1, n):
        step = nums[i] - nums[i - 1]
        continues = i >= 2 and nums[i - 1] - nums[i - 2] == step
        ending[i] = ending[i - 1] + 1 if continues else 2
    for i in range(n - 2, -1, -1):
        step = nums[i + 1] - nums[i]
        continues = i + 2 < n and nums[i + 2] - nums[i + 1] == step
        starting[i] = starting[i + 1] + 1 if continues else 2
    return [ending, starting]`,englishPseudocode:{javascript:`FUNCTION build both run-length tables
    Fill both tables with ones
    Visit each index after the first from left to right
        If the last two steps exist and match, extend the previous ending length by one
        Otherwise record a pair of length two
    Visit each index before the last from right to left
        If the next two steps exist and match, extend the next starting length by one
        Otherwise record a pair of length two
    Return the ending table and the starting table`,python:`FUNCTION build both run-length tables
    Fill both tables with ones
    Visit each index after the first from left to right
        If the last two steps exist and match, extend the previous ending length by one
        Otherwise record a pair of length two
    Visit each index before the last from right to left
        If the next two steps exist and match, extend the next starting length by one
        Otherwise record a pair of length two
    Return the ending table and the starting table`},walkthrough:`1. For [11, 8, 5, 7, 9], the four steps are −3, −3, 2, and 2. Start the ending lengths at index 0 with 1.
2. At 8 there is one pair, length 2. At 5 the repeated step −3 extends it to 3. At 7 the new step 2 starts a pair. At 9 the same step grows it to 3. The ending table is [1, 2, 3, 2, 3].
3. Start the backward scan at 9 with length 1. The pair [7, 9] gives 2, and adding 5 makes [5, 7, 9] of length 3. At 8 the steps −3 and 2 differ, giving 2. At 11 the two steps of −3 give 3.
4. Return [[1, 2, 3, 2, 3], [3, 2, 3, 2, 1]]. The value 5 ends one run and starts another.`,timeComplexity:"O(n)",spaceComplexity:"O(n) for the two output arrays, O(1) additional space",variables:{n:"number of values in nums"},pythonWalkthrough:`1. For [11, 8, 5, 7, 9], the four steps are −3, −3, 2, and 2. Start the ending lengths at index 0 with 1.
2. At 8 there is one pair, length 2. At 5 the repeated step −3 extends it to 3. At 7 the new step 2 starts a pair. At 9 the same step grows it to 3. The ending table is [1, 2, 3, 2, 3].
3. Start the backward scan at 9 with length 1. The pair [7, 9] gives 2, and adding 5 makes [5, 7, 9] of length 3. At 8 the steps −3 and 2 differ, giving 2. At 11 the two steps of −3 give 3.
4. Return [[1, 2, 3, 2, 3], [3, 2, 3, 2, 1]]. The value 5 ends one run and starts another.`,example:`nums = [11, 8, 5, 7, 9]
Output = [[1, 2, 3, 2, 3], [3, 2, 3, 2, 1]]`}],n=[{args:[[11,8,5,7,9]],want:[[1,2,3,2,3],[3,2,3,2,1]]},{args:[[4,4,4,9]],want:[[1,2,3,2],[3,2,2,1]]},{args:[[]],want:[[],[]]},{args:[[6]],want:[[1],[1]]},{args:[[-1,-4]],want:[[1,2],[2,1]]},{args:[[1,3,0,5]],want:[[1,2,2,2],[2,2,2,1]]}],i={question:"In [9, 7, 5, 6], what changes when you append 6? Work out why the new ending length is 2 and identify the information you would compare to extend a run in either direction.",answer:"The step changes from −2 to +1. The pair [5, 6] is already arithmetic, so 6 ends a run of length 2. A third or later value extends the previous run only if the two neighboring differences agree. Reverse the dependency to compute starting lengths from the right."},s={descriptionMarkdown:e,solutions:t,cases:n,designCheck:i};export{n as cases,s as default,e as descriptionMarkdown,i as designCheck,t as solutions};
