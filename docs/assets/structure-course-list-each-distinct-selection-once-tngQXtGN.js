const e="nums is a sorted list of integers, possibly with repeats. Return all distinct selections in lexicographic order, including the empty one. Each position may be used at most once.\n\n**Examples**\n\n```text\nnums = [1, 1, 2]\nOutput = [[], [1], [1, 1], [1, 1, 2], [1, 2], [2]]\n```\n\n```text\nnums = []\nOutput = [[]]\n```",n=[{title:"List each distinct selection once",intuition:"Increasing positions prevent picking the same item twice. Skipping a repeated sibling prevents the same value prefix appearing twice.",approach:"Save the current prefix and explore one later position at a time.",hints:["When can you use a second copy of the same value?"],code:`function solve(nums) {
    const answer = [];
    const path = [];
    function visit(start) {
        answer.push(path.slice());
        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) continue;
            path.push(nums[i]);
            visit(i + 1);
            path.pop();
        }
    }
    visit(0);
    return answer;
}`,pythonCode:`def solve(nums):
    answer = []
    path = []
    def visit(start):
        answer.append(path.copy())
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            visit(i + 1)
            path.pop()
    visit(0)
    return answer`,englishPseudocode:{javascript:`FUNCTION list each distinct selection once
    FUNCTION explore the next choices:
        Save a copy of the current selection
        Try each available position in order
            Skip another equal choice at this same depth
            Append its value, explore later positions, then undo this choice
    Begin with an empty selection and return the saved copies`,python:`FUNCTION list each distinct selection once
    FUNCTION explore the next choices:
        Save a copy of the current selection
        Try each available position in order
            Skip another equal choice at this same depth
            Append its value, explore later positions, then undo this choice
    Begin with an empty selection and return the saved copies`},walkthrough:"For [1, 1, 2] save [], [1], [1, 1], [1, 1, 2], then [1, 2]. Back at the root, skip the second 1 as an equal sibling and save [2]. Return those six selections.",pythonWalkthrough:"For [1, 1, 2] save [], [1], [1, 1], [1, 1, 2], then [1, 2]. Back at the root, skip the second 1 as an equal sibling and save [2]. Return those six selections.",explanation:"A saved copy stays unchanged when the working selection is shortened for the next sibling.",timeComplexity:"O((N + 1) * 2^N)",spaceComplexity:"O(N + S)",variables:{N:"number of input positions",S:"total number of saved lists and elements in the output"},example:`nums = [1, 1, 2]
Output = [[], [1], [1, 1], [1, 1, 2], [1, 2], [2]]`}],t=[{args:[[1,1,2]],want:[[],[1],[1,1],[1,1,2],[1,2],[2]]},{args:[[]],want:[[]]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
