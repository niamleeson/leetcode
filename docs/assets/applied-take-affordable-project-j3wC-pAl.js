const t=`Each project has [required capital, profit]. You may take at most one of two projects. Return the highest nonnegative profit you can earn with the available capital. The required amount is a threshold and does not reduce profit.

**Examples**

\`\`\`text
projects = [[4, 9], [1, 3]]
capital = 2
Output = 3
\`\`\`

\`\`\`text
projects = [[1, 2], [2, 7]]
capital = 2
Output = 7
\`\`\``,e=[{title:"Choose a project from two offers",intuition:"A high profit is useful only if its project is currently eligible.",approach:"Begin with zero attainable profit. For each of the two projects: If its capital requirement fits, compare its profit to the best eligible profit. Return the best attainable profit.",hints:["Treat doing nothing as profit zero."],code:`function solve(projects, capital) {
    let best = 0;
    for (const [required, profit] of projects) {
        if (required <= capital) best = Math.max(best, profit);
    }
    return best;
}`,pythonCode:`def solve(projects, capital):
    best = 0
    for required, profit in projects:
        if required <= capital:
            best = max(best, profit)
    return best`,englishPseudocode:{javascript:`FUNCTION Choose a project from two offers with projects, capital
    Begin with zero attainable profit.
    For each of the two projects:
        If its capital requirement fits, compare its profit to the best eligible profit.
    Return the best attainable profit.`,python:`FUNCTION Choose a project from two offers with projects, capital
    Begin with zero attainable profit.
    For each of the two projects:
        If its capital requirement fits, compare its profit to the best eligible profit.
    Return the best attainable profit.`},walkthrough:`1. The first project requires 4, above the available 2. Skip it.
2. The second requires 1, so its profit 3 is eligible. Return 3.`,pythonWalkthrough:`1. The first project requires 4, above the available 2. Skip it.
2. The second requires 1, so its profit 3 is eligible. Return 3.`,explanation:"With one selection remaining, the best eligible profit is the optimal choice. The exercise always supplies exactly two projects.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`projects = [[4, 9], [1, 3]]
capital = 2
Output = 3`}],i=[{args:[[[4,9],[1,3]],2],want:3},{args:[[[1,2],[2,7]],2],want:7},{args:[[[4,5],[3,2]],0],want:0}],o={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,o as default,t as descriptionMarkdown,e as solutions};
