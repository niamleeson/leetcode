const e="Return the largest nonnegative x strictly below positive n such that x and x + 1 have no lit binary position in common. Inputs are at most 2 to the power of 31.\n\n**Examples**\n\n```text\nn = 7\nOutput = 3\n```\n\n```text\nn = 8\nOutput = 7\n```\n\n```text\nn = 1\nOutput = 0\n```",t=[{title:"Find the largest mask disjoint from its successor",intuition:"Adding one clears a trailing run of ones. Any set bit higher than that run stays on in both numbers.",hints:["The permitted candidates are 0, 1, 3, 7, 15 and so on."],approach:"Find the highest power of two at most n. Return the mask with every lower position set.",explanation:"Only a low run of all ones can disappear completely when one is added. Subtracting one from the largest power of two at most n gives the largest such value strictly below n, even when n itself is all ones.",code:`function solve(n) {
    let power = 1;
    while (power * 2 <= n) power *= 2;
    return power - 1;
}`,pythonCode:`def solve(n):
    power = 1
    while power * 2 <= n:
        power *= 2
    return power - 1`,englishPseudocode:{javascript:`FUNCTION find the largest mask disjoint from its successor
    Start at the lowest power of two.
    While doubling the power would still fit inside the limit:
        Choose that larger power.
    Fill all positions below the chosen power by taking its predecessor.
    Return that mask.`,python:`FUNCTION find the largest mask disjoint from its successor
    Start at the lowest power of two.
    While doubling the power would still fit inside the limit:
        Choose that larger power.
    Fill all positions below the chosen power by taking its predecessor.
    Return that mask.`},walkthrough:"For n = 7, powers 1, 2 and 4 fit, but 8 does not. The predecessor of 4 is 3 (binary 011), whose successor is 100. They have no lit position in common. The larger candidate 7 is excluded because the bound is strict.",pythonWalkthrough:"For n = 7, powers 1, 2 and 4 fit, but 8 does not. The predecessor of 4 is 3 (binary 011), whose successor is 100. They have no lit position in common. The larger candidate 7 is excluded because the bound is strict.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"strict upper bound"},example:`n = 7
Output = 3`}],n=[{args:[7],want:3},{args:[8],want:7},{args:[1],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
