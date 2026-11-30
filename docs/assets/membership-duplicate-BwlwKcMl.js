const e="Return true if at least one value occurs twice in nums, otherwise return false.\n\n**Examples**\n\n```text\nnums = [1, 2, 3, 1]\nOutput = true\n```\n\n```text\nnums = [1, 2, 3, 4]\nOutput = false\n```",n=[{title:"Look for an earlier occurrence",intuition:"The first repeated value is enough to settle the question. This time the caller wants a yes/no answer.",hints:["What should a one-element list return?"],approach:"Check each value against the set of strictly earlier values. Stop at the first match; otherwise remember the value for later.",code:`var containsDuplicate = function(nums) {
    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) return true;
        seen.add(num);
    }
    return false;
};`,pythonCode:`class Solution:
    def containsDuplicate(self, nums):
        seen = set()
        for num in nums:
            if num in seen:
                return True
            seen.add(num)
        return False`,englishPseudocode:{javascript:`FUNCTION detect a duplicate
    Start with no earlier values
    For each value in input order:
        If it was seen earlier, return true
        Remember it for later positions
    Return false after all values are distinct`,python:`FUNCTION detect a duplicate
    Start with no earlier values
    For each value in input order:
        If it was seen earlier, return true
        Remember it for later positions
    Return false after all values are distinct`},walkthrough:`Visit [1, 2, 3, 1].
1 is new → remember {1}.
2 is new → {1, 2}.
3 is new → {1, 2, 3}.
1 is present before this visit → return true.`,pythonWalkthrough:`Visit [1, 2, 3, 1].
1 is new → remember {1}.
2 is new → {1, 2}.
3 is new → {1, 2, 3}.
1 is present before this visit → return true.`,explanation:"Checking before insertion ensures the current occurrence never matches itself. Set operations take expected constant time per value.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of values in nums"},example:`nums = [1, 2, 3, 1]
Output = true`}],t=[{args:[[1,2,3,1]],want:!0},{args:[[1,2,3,4]],want:!1},{args:[[-1,-1]],want:!0}],r="containsDuplicate",s={descriptionMarkdown:e,solutions:n,cases:t,entryPoint:r};export{t as cases,s as default,e as descriptionMarkdown,r as entryPoint,n as solutions};
