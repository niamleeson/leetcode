const e=`Given [[1, 1]] from the one-step branch and [[2]] from the two-step branch, return one list containing both routes.

**Examples**

\`\`\`text
first_branch = [[1, 1]]
second_branch = [[2]]
Output = [[1, 1], [2]]
\`\`\`

\`\`\`text
first_branch = []
second_branch = [[1], [2]]
Output = [[1], [2]]
\`\`\``,n=[{title:"Collect two finished branches",intuition:"The inputs already contain finished routes. Combine the outer lists while preserving the moves within each route.",approach:"Copy the first outer list and extend it with finished routes from the other branch.",hints:["Should a route such as [1, 1] stay together?"],code:`function solve(firstBranch, secondBranch) {
    const routes = firstBranch.slice();
    routes.push(...secondBranch);
    return routes;
}`,pythonCode:`def solve(first_branch, second_branch):
    routes = first_branch.copy()
    routes.extend(second_branch)
    return routes`,englishPseudocode:{javascript:`FUNCTION collect two finished branches
    Copy the completed routes from the first branch
    Append every finished route from the second branch
    Return the combined collection`,python:`FUNCTION collect two finished branches
    Copy the completed routes from the first branch
    Append every finished route from the second branch
    Return the combined collection`},walkthrough:`Copy the first branch into [[1, 1]].
Append [2] from the second branch as one complete route.
Return [[1, 1], [2]].`,pythonWalkthrough:`Copy the first branch into [[1, 1]].
Append [2] from the second branch as one complete route.
Return [[1, 1], [2]].`,explanation:"Each element of the result remains a whole route; combining branch collections preserves that grouping.",timeComplexity:"O(R + 1)",spaceComplexity:"O(R + 1)",variables:{R:"Total number of routes across both branches. The output copies the outer collection."},example:`first_branch = [[1, 1]]
second_branch = [[2]]
Output = [[1, 1], [2]]`}],t=[{args:[[[1,1]],[[2]]],want:[[1,1],[2]]},{args:[[],[[1],[2]]],want:[[1],[2]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
