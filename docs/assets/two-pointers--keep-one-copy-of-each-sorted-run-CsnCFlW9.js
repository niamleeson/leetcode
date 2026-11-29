const e="Given sorted integers, return a new list containing the first value from each run of equal values.\n\n**Examples**\n\n```text\nnums = [1, 1, 3, 3, 5]\nOutput = [1, 3, 5]\n```\n\n```text\nnums = []\nOutput = []\n```",n=[{title:"Keep one copy of each sorted run",intuition:"In sorted order, the first position of each run represents one distinct value.",approach:"Begin with an empty result. Return the representatives.",hints:["How does a sorted run announce its first position?"],code:`function solve(nums) {
    const kept = [];
    for (let i = 0; i < nums.length; i++) {
        if (i === 0 || nums[i] !== nums[i - 1]) {
            kept.push(nums[i]);
        }
    }
    return kept;
}`,pythonCode:`def solve(nums):
    kept = []
    for i in range(len(nums)):
        if i == 0 or nums[i] != nums[i - 1]:
            kept.append(nums[i])
    return kept`,englishPseudocode:{javascript:`FUNCTION keep one copy of each sorted run
    Begin with an empty result
    For each position:
        If it is the first or differs from its predecessor, keep its value
    Return the representatives`,python:`FUNCTION keep one copy of each sorted run
    Begin with an empty result
    For each position:
        If it is the first or differs from its predecessor, keep its value
    Return the representatives`},walkthrough:`In [1, 1, 3, 3, 5], keep the first 1 and skip its twin.
Keep the 3 that follows a 1 and skip the next 3.
Keep 5 after 3. Return [1, 3, 5].`,pythonWalkthrough:`In [1, 1, 3, 3, 5], keep the first 1 and skip its twin.
Keep the 3 that follows a 1 and skip the next 3.
Keep 5 after 3. Return [1, 3, 5].`,explanation:"Writing those same representatives back to an earlier position in the input gives an in-place compaction.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of input values. Space includes the returned representatives."},example:`nums = [1, 1, 3, 3, 5]
Output = [1, 3, 5]`}],t=[{args:[[1,1,3,3,5]],want:[1,3,5]},{args:[[]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
