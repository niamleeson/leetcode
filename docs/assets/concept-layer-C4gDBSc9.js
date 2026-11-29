const t="Each group is a flat list of small integers. Return the total of all the lists. The outer list and any group may be empty.\n\n**Examples**\n\n```text\ngroups = [[2], [3, 4], []]\nOutput = 9\n```\n\n```text\ngroups = []\nOutput = 0\n```",e=[{title:"Add the numbers in one layer",intuition:"Sum each group and combine those subtotals. At this stage, the groups are all exactly one layer deep.",approach:"Visit each group, then add each of its numbers to one total.",hints:["What should an empty group contribute?"],code:`function solve(groups) {
    let total = 0;
    for (const group of groups) {
        for (const n of group) total += n;
    }
    return total;
}`,pythonCode:`def solve(groups):
    return sum(sum(group) for group in groups)`,englishPseudocode:{javascript:`FUNCTION add the numbers in one layer
    Start with an empty total
    For each group:
        Add each of its numbers to the total
    Return the combined total`,python:`FUNCTION add the numbers in one layer
    Start with an empty total
    For each group:
        Add each of its numbers to the total
    Return the combined total`},walkthrough:`For [[2], [3, 4], []], the first group contributes 2.
The second adds 3 and 4, bringing the total to 9.
The empty group contributes zero. Return 9.`,pythonWalkthrough:`For [[2], [3, 4], []], the first group contributes 2.
The second adds 3 and 4, bringing the total to 9.
The empty group contributes zero. Return 9.`,explanation:"Every number belongs to one group, so this double traversal includes it exactly once.",timeComplexity:"O(G + N)",spaceComplexity:"O(1)",variables:{G:"number of groups",N:"total number of integers"},example:`groups = [[2], [3, 4], []]
Output = 9`}],o=[{args:[[[2],[3,4],[]]],want:9},{args:[[]],want:0},{args:[[[0],[-1]]],want:-1}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
