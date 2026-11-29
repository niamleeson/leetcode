const e="Given the length n of a zero-based array heap, return the parent indices from last parent back to root. Leaves have no children and need no repair.\n\n**Examples**\n\n```text\nn = 6\nOutput = [2, 1, 0]\n```\n\n```text\nn = 1\nOutput = []\n```\n\n```text\nn = 5\nOutput = [1, 0]\n```",n=[{title:"Choose a safe bottom-up heap repair order",intuition:"Children have larger indices than their parent. Repairing parents in reverse index order gives each repair valid child heaps.",approach:"Begin at the last interior node and work back to zero.",hints:["Leaves are already valid one-node heaps."],code:`function solve(n) {
    let order = [];
    let parent = (Math.floor((n) / (2))) - 1;
    while (parent >= 0) {
        order.push(parent);
        parent -= 1;
    }
    return order;
}`,pythonCode:`def solve(n):
    order = []
    parent = n // 2 - 1
    while parent >= 0:
        order.append(parent)
        parent -= 1
    return order`,englishPseudocode:{javascript:`FUNCTION schedule heap repairs
    Begin with the final node that has a child
    Record each parent while walking backward toward the root
    Return the repair order`,python:`FUNCTION schedule heap repairs
    Begin with the final node that has a child
    Record each parent while walking backward toward the root
    Return the repair order`},walkthrough:`1. Six slots have last child index 5, whose parent is 2.
2. Repair parent 2, then 1, then 0 so child subtrees are ready.
3. Return [2,1,0].`,pythonWalkthrough:`1. Six slots have last child index 5, whose parent is 2.
2. Repair parent 2, then 1, then 0 so child subtrees are ready.
3. Return [2,1,0].`,explanation:"This creates a heap from arbitrary values before any maximum is moved out to its final sorted position.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of slots in the heap."},example:`n = 6
Output = [2, 1, 0]`}],a=[{args:[6],want:[2,1,0]},{args:[1],want:[]},{args:[5],want:[1,0]}],r={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,r as default,e as descriptionMarkdown,n as solutions};
