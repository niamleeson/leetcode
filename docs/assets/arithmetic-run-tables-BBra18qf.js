const n="An **arithmetic run** uses neighboring values with the same step each time. For example, `[11, 8, 5]` has step −3.\n\nWrite `solve(nums)` to return `[ending, starting]`.\n\n- `ending[i]` is the length of the longest run **ending** at `i`.\n- `starting[i]` is the length of the longest run **starting** at `i`.\n\nReturn `[[], []]` for empty input.\n\n**Examples**\n\n```text\nnums = [11, 8, 5, 7, 9]\nOutput = [[1, 2, 3, 2, 3], [3, 2, 3, 2, 1]]\n```\n\nThe 5 ends `[11, 8, 5]` and starts `[5, 7, 9]`.\n\n```text\nnums = [4, 4, 4, 9]\nOutput = [[1, 2, 3, 2], [3, 2, 2, 1]]\n```",t=[{title:"Compare two steps in a row",intuition:"A run of three needs two equal steps. Each new value either continues that step or starts a fresh pair.",approach:"Start single values at length 1. Scan forward for ending and backward for starting. When the next step matches, add 1 to the previous length. Otherwise use 2 for the pair.",hints:["Can a step be negative or zero?","Compare the two differences in each group of three."],explanation:"A change in step still leaves a pair. That is why the two runs share the 5. Count values in each run, so two equal steps give a length of 3.",code:`function solve(nums) {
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
    Return the ending table and the starting table`},walkthrough:`1. The steps are −3, −3, +2, +2.
2. Going forward, [11, 8, 5] grows to 3. At 7 the step changes. At 9 it repeats. This gives [1, 2, 3, 2, 3].
3. Going backward, [5, 7, 9] grows to 3. At 8 the step changes. Store the counts in order as [3, 2, 3, 2, 1].`,timeComplexity:"O(n)",spaceComplexity:"O(n) for the two output arrays, O(1) additional space",variables:{n:"number of values in nums"},pythonWalkthrough:`1. The steps are −3, −3, +2, +2.
2. Going forward, [11, 8, 5] grows to 3. At 7 the step changes. At 9 it repeats. This gives [1, 2, 3, 2, 3].
3. Going backward, [5, 7, 9] grows to 3. At 8 the step changes. Store the counts in order as [3, 2, 3, 2, 1].`,example:`nums = [11, 8, 5, 7, 9]
Output = [[1, 2, 3, 2, 3], [3, 2, 3, 2, 1]]`}],e=[{args:[[11,8,5,7,9]],want:[[1,2,3,2,3],[3,2,3,2,1]]},{args:[[4,4,4,9]],want:[[1,2,3,2],[3,2,2,1]]},{args:[[]],want:[[],[]]},{args:[[6]],want:[[1],[1]]},{args:[[-1,-4]],want:[[1,2],[2,1]]},{args:[[1,3,0,5]],want:[[1,2,2,2],[2,2,2,1]]}],s={question:"In [11, 8, 5, 7], why does the run ending at 7 have length 2?",answer:"The step changes from −3 to +2. The pair [5, 7] starts a new run."},i={descriptionMarkdown:n,solutions:t,cases:e,designCheck:s};export{e as cases,i as default,n as descriptionMarkdown,s as designCheck,t as solutions};
