const e="Each entry gives the head value of one sorted chain or null when empty. Return the initial candidates as [value,chain index] pairs, in chain index order, ready to enter a priority queue.\n\n**Examples**\n\n```text\nheads = [4, null, 1]\nOutput = [[4, 0], [1, 2]]\n```\n\n```text\nheads = [null, null]\nOutput = []\n```",n=[{title:"Seed the candidates for a k-way merge",intuition:"Only the head of a sorted chain can beat the heads of the other chains.",approach:"Create exactly one entry for every live source, remembering which chain supplied it.",hints:["What can an empty chain contribute?"],code:`function solve(heads) {
    const candidates = [];
    for (let i = 0; i < heads.length; i++) {
        if (heads[i] !== null) candidates.push([heads[i], i]);
    }
    return candidates;
}`,pythonCode:`def solve(heads):
    return [[value, i] for i, value in enumerate(heads) if value is not None]`,englishPseudocode:{javascript:`FUNCTION seed the candidates for a k-way merge
    Inspect the head of each source in order
        If it exists, save its value together with its source ID
    Return the initial candidates`,python:`FUNCTION seed the candidates for a k-way merge
    Inspect the head of each source in order
        If it exists, save its value together with its source ID
    Return the initial candidates`},walkthrough:`1. Heads [4,null,1]. Chain 0 contributes [4,0]. Chain 1 is empty.
2. Chain 2 contributes [1,2]. Return [[4,0],[1,2]].`,pythonWalkthrough:`1. Heads [4,null,1]. Chain 0 contributes [4,0]. Chain 1 is empty.
2. Chain 2 contributes [1,2]. Return [[4,0],[1,2]].`,explanation:"A minimum-priority queue can expose the cheapest of these entries; Heap / Priority Queue’s opening chapter practices insertion and removal.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"number of input chains"},example:`heads = [4, null, 1]
Output = [[4, 0], [1, 2]]`}],t=[{args:[[4,null,1]],want:[[4,0],[1,2]]},{args:[[null,null]],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
