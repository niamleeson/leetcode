const e="nums is a sorted list of integers with distinct values. Return all distinct selections in lexicographic order, including the empty one. Each position may be used at most once.\n\n**Examples**\n\n```text\nnums = [1, 3]\nOutput = [[], [1], [1, 3], [3]]\n```\n\n```text\nnums = []\nOutput = [[]]\n```",n=[{title:"List every increasing selection",intuition:"Increasing positions prevent picking the same item twice. Each current prefix is also a complete valid selection.",approach:"Save the current prefix and explore one later position at a time.",hints:["Why should the next choice start after the position just picked?"],code:`function solve(nums) {
    const answer = [];
    const path = [];
    function visit(start) {
        answer.push(path.slice());
        for (let i = start; i < nums.length; i++) {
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
            path.append(nums[i])
            visit(i + 1)
            path.pop()
    visit(0)
    return answer`,englishPseudocode:{javascript:`FUNCTION list every increasing selection
    FUNCTION explore the next choices:
        Save a copy of the current selection
        Try each available position in order
            Append its value, explore later positions, then undo this choice
    Begin with an empty selection and return the saved copies`,python:`FUNCTION list every increasing selection
    FUNCTION explore the next choices:
        Save a copy of the current selection
        Try each available position in order
            Append its value, explore later positions, then undo this choice
    Begin with an empty selection and return the saved copies`},walkthrough:"For [1, 3], first save []. Choose 1 and save [1], then 3 and save [1, 3]. Undo both. Choose 3 as the first value, save [3], and finish.",pythonWalkthrough:"For [1, 3], first save []. Choose 1 and save [1], then 3 and save [1, 3]. Undo both. Choose 3 as the first value, save [3], and finish.",explanation:"A saved copy stays unchanged when the working selection is shortened for the next sibling.",timeComplexity:"O((N + 1) * 2^N)",spaceComplexity:"O(N + S)",variables:{N:"number of input positions",S:"total number of saved lists and elements in the output"},example:`nums = [1, 3]
Output = [[], [1], [1, 3], [3]]`}],t=[{args:[[1,3]],want:[[],[1],[1,3],[3]]},{args:[[]],want:[[]]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
