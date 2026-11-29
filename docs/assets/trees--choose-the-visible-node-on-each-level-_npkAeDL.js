const e="Given nonempty levels in left-to-right order, return the values visible from the right side. The outer list may be empty.\n\n**Examples**\n\n```text\nlevels = [[1], [2, 3], [4]]\nOutput = [1, 3, 4]\n```\n\n```text\nlevels = []\nOutput = []\n```",n=[{title:"Choose the visible node on each level",intuition:"Visibility depends on depth and horizontal order, including depths without a right child at the root.",approach:"Keep the final value encountered in each left-to-right level.",hints:["Select the last existing node in a level."],code:`function solve(levels) {
    let view = [];
    for (const level of levels) {
        view.push(level.at(-1));
    }
    return view;
}`,pythonCode:`def solve(levels):
    view = []
    for level in levels:
        view.append(level[-1])
    return view`,englishPseudocode:{javascript:`FUNCTION read the right-side view
    For each nonempty level:
        Select its rightmost existing node
    Return one value per level`,python:`FUNCTION read the right-side view
    For each nonempty level:
        Select its rightmost existing node
    Return one value per level`},walkthrough:`1. Levels [1], [2,3], and [4] end at 1, 3, and 4.
2. The deepest visible node comes from the only branch remaining.
3. Return [1,3,4].`,pythonWalkthrough:`1. Levels [1], [2,3], and [4] end at 1, 3, and 4.
2. The deepest visible node comes from the only branch remaining.
3. Return [1,3,4].`,explanation:"When integrating with BFS, record the last node of the current level before advancing.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of already assembled levels."},example:`levels = [[1], [2, 3], [4]]
Output = [1, 3, 4]`}],t=[{args:[[[1],[2,3],[4]]],want:[1,3,4]},{args:[[]],want:[]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
