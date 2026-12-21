const e="Write solve(nums). For each index, find the first index to its right with an equal or larger value. Use the array length if none exists. Return the indices in a list. Use a nonempty integer array.\n\n**Examples**\n\n```text\nsolve([3,1,2,3])\nOutput = [3,2,3,4]\n```\n\n```text\nsolve([4,4,1])\nOutput = [1,3,3]\n```",n={question:"Why do we keep indices on the stack instead of the values alone?",answer:"The answer belongs to a particular position. An index tells us both where to write and which value to compare."},t=[{title:"Find the next equal or larger value",code:`function solve(nums) {
    const next = Array(nums.length).fill(nums.length);
    const stack = [];
    for (let i = 0; i < nums.length; i++) {
        while (stack.length && nums[stack[stack.length - 1]] <= nums[i]) {
            next[stack.pop()] = i;
        }
        stack.push(i);
    }
    return next;
}`,pythonCode:`def solve(nums):
    nxt = [len(nums)] * len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] <= x:
            nxt[stack.pop()] = i
        stack.append(i)
    return nxt`,englishPseudocode:{javascript:`FUNCTION find the next equal or larger value
    Default every answer to the array length
    For each index from left to right
        While the top value is at most the current value
            Pop its index and record the current index as its answer
        Push the current index
    Return the answers`,python:`FUNCTION find the next equal or larger value
    Default every answer to the array length
    For each index from left to right
        While the top value is at most the current value
            Pop its index and record the current index as its answer
        Push the current index
    Return the answers`},walkthrough:"For [3, 1, 2, 3], push 0 and 1. The 2 at index 2 pops 1, so next[1] = 2. Push 2. The final 3 pops 2 and 0, giving both answer 3. Index 3 keeps the default 4. Return [3, 2, 3, 4].",pythonWalkthrough:"For [3, 1, 2, 3], stack reaches [0, 1]. At i = 2 pop 1, write nxt[1] = 2 and append 2. At i = 3 pop 2, then 0, and write 3 for both. Return [3, 2, 3, 4].",intuition:"Each index waits for a number that can end its stretch as the rightmost maximum. A single new value can settle several waiting indices.",approach:"Keep waiting indices in decreasing order of value. As each new value arrives, pop every smaller or equal value and record the answer.",hints:["What does a 5 settle if the waiting values are 8, 4 and 2?","Pop until the top is strictly larger than the new value."],explanation:"If an earlier number could have answered a waiting index, that index would already be gone. So the first value to pop it supplies exactly the right boundary. Each index enters and leaves the stack at most once.",timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"number of indices"}}],a=[{args:[[3,1,2,3]],want:[3,2,3,4]},{args:[[4,4,1]],want:[1,3,3]},{args:[[4]],want:[1]},{args:[[-1,-3,0]],want:[2,2,3]},{args:[[5,4,3]],want:[3,3,3]}],s={descriptionMarkdown:e,designCheck:n,solutions:t,cases:a};export{a as cases,s as default,e as descriptionMarkdown,n as designCheck,t as solutions};
