const e=`nums is a sorted list of distinct seat numbers. Return all selections of exactly k seats in lexicographic order. k is nonnegative and may exceed the number of seats.

**Examples**

\`\`\`text
nums = [2, 4, 7]
k = 2
Output = [[2, 4], [2, 7], [4, 7]]
\`\`\`

\`\`\`text
nums = []
k = 0
Output = [[]]
\`\`\``,n=[{title:"Choose exactly k seats",intuition:"A candidate far enough to the right can leave too few seats for the remaining slots.",approach:"Stop exploring a start when the suffix has fewer seats than you still need.",hints:["Which is the final legal starting position when two seats are still needed?"],code:`function solve(nums, k) {
    const answer = [];
    const path = [];
    function visit(start) {
        if (path.length === k) {
            answer.push(path.slice());
            return;
        }
        const need = k - path.length;
        for (let i = start; i <= nums.length - need; i++) {
            path.push(nums[i]);
            visit(i + 1);
            path.pop();
        }
    }
    visit(0);
    return answer;
}`,pythonCode:`def solve(nums, k):
    answer = []
    path = []
    def visit(start):
        if len(path) == k:
            answer.append(path.copy())
            return
        need = k - len(path)
        for i in range(start, len(nums) - need + 1):
            path.append(nums[i])
            visit(i + 1)
            path.pop()
    visit(0)
    return answer`,englishPseudocode:{javascript:`FUNCTION choose exactly k seats
    FUNCTION explore the next choices:
        When the selection is full, save a copy and return
        Determine how many more choices are required
        Try each start leaving room to finish
            Add one choice, explore later seats, then remove it
    Start before the first seat and return all full selections`,python:`FUNCTION choose exactly k seats
    FUNCTION explore the next choices:
        When the selection is full, save a copy and return
        Determine how many more choices are required
        Try each start leaving room to finish
            Add one choice, explore later seats, then remove it
    Start before the first seat and return all full selections`},walkthrough:"For [2, 4, 7] and k = 2, begin with 2 and finish with 4 or 7. Begin with 4 and finish with 7. Starting with 7 cannot fill both slots. Return [[2, 4], [2, 7], [4, 7]].",pythonWalkthrough:"For [2, 4, 7] and k = 2, begin with 2 and finish with 4 or 7. Begin with 4 and finish with 7. Starting with 7 cannot fill both slots. Return [[2, 4], [2, 7], [4, 7]].",explanation:"Choices increase in position, so every selected group is generated in exactly one order.",timeComplexity:"O((N + 1) * 2^N)",spaceComplexity:"O(K + S)",variables:{N:"number of seats; the bound covers all subsets",K:"required number of seats",S:"total size of the returned selections"},example:`nums = [2, 4, 7]
k = 2
Output = [[2, 4], [2, 7], [4, 7]]`}],t=[{args:[[2,4,7],2],want:[[2,4],[2,7],[4,7]]},{args:[[],0],want:[[]]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
