const e="nums contains distinct integers in increasing order. Return every ordering of its entries, in lexicographic order. The empty list has one ordering: the empty ordering.\n\n**Examples**\n\n```text\nnums = [2, 4]\nOutput = [[2, 4], [4, 2]]\n```\n\n```text\nnums = []\nOutput = [[]]\n```",n=[{title:"Arrange all the distinct labels",intuition:"Each slot can use any label absent from the current partial ordering.",approach:"Mark each chosen label only for the lifetime of the current branch.",hints:["When a branch returns, which two pieces of working state need restoring?"],code:`function solve(nums) {
    const used = new Set();
    const answer = [];
    const path = [];
    function visit() {
        if (path.length === nums.length) {
            answer.push(path.slice());
            return;
        }
        for (const value of nums) {
            if (used.has(value)) continue;
            used.add(value);
            path.push(value);
            visit();
            path.pop();
            used.delete(value);
        }
    }
    visit();
    return answer;
}`,pythonCode:`def solve(nums):
    used = set()
    answer = []
    path = []
    def visit():
        if len(path) == len(nums):
            answer.append(path.copy())
            return
        for value in nums:
            if value in used:
                continue
            used.add(value)
            path.append(value)
            visit()
            path.pop()
            used.remove(value)
    visit()
    return answer`,englishPseudocode:{javascript:`FUNCTION arrange all the distinct labels
    FUNCTION explore the next choices:
        If all slots are filled, save a copy and return
        For each unused label in sorted order:
            Mark the label, append it and fill the remaining slots
            Undo both changes before trying the next label
    Explore the empty ordering and return all saved copies`,python:`FUNCTION arrange all the distinct labels
    FUNCTION explore the next choices:
        If all slots are filled, save a copy and return
        For each unused label in sorted order:
            Mark the label, append it and fill the remaining slots
            Undo both changes before trying the next label
    Explore the empty ordering and return all saved copies`},walkthrough:"For [2, 4], choose 2 for the first slot and 4 for the second, producing [2, 4]. Undo both choices. Choose 4 first and 2 second, producing [4, 2].",pythonWalkthrough:"For [2, 4], choose 2 for the first slot and 4 for the second, producing [2, 4]. Undo both choices. Choose 4 first and 2 second, producing [4, 2].",explanation:"Every permutation chooses a different first differing slot, so complete branches cannot duplicate each other.",timeComplexity:"O((N + 1) * N!)",spaceComplexity:"O(N + S)",variables:{N:"number of distinct labels",S:"total size of saved orderings"},example:`nums = [2, 4]
Output = [[2, 4], [4, 2]]`}],t=[{args:[[2,4]],want:[[2,4],[4,2]]},{args:[[]],want:[[]]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
