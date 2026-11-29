const e="In a line of cells, 0 is empty, 1 is fresh and 2 is rotten. Return the line after exactly one simultaneous minute of spread to adjacent fresh cells.\n\n**Examples**\n\n```text\ncells = [2, 1, 1, 0]\nOutput = [2, 2, 1, 0]\n```\n\n```text\ncells = [1, 0, 2]\nOutput = [1, 0, 2]\n```",n=[{title:"Spread rot for exactly one minute",intuition:"Only cells rotten at the beginning of a minute can spread during that minute.",approach:"Read neighbors from the old line and write changes into a new line.",hints:["Which line should supply the neighbor checks?"],code:`function solve(cells) {
    const next = [...cells];
    for (let i = 0; i < cells.length; i++) {
        if (cells[i] === 1 && (cells[i - 1] === 2 || cells[i + 1] === 2)) next[i] = 2;
    }
    return next;
}`,pythonCode:`def solve(cells):
    following = cells.copy()
    for i, cell in enumerate(cells):
        left = i > 0 and cells[i - 1] == 2
        right = i + 1 < len(cells) and cells[i + 1] == 2
        if cell == 1 and (left or right):
            following[i] = 2
    return following`,englishPseudocode:{javascript:`FUNCTION spread rot for exactly one minute
    Copy the starting line
    Inspect each fresh cell in the original line:
        Mark its copy rotten if either old neighbor was rotten
    Return the updated line`,python:`FUNCTION spread rot for exactly one minute
    Copy the starting line
    Inspect each fresh cell in the original line:
        Mark its copy rotten if either old neighbor was rotten
    Return the updated line`},walkthrough:`[2,1,1,0].
The fresh cell at position 1 touches the original rotten cell.
Position 2 only touches an originally fresh cell, so it stays fresh.
Return [2,2,1,0].`,pythonWalkthrough:`[2,1,1,0].
The fresh cell at position 1 touches the original rotten cell.
Position 2 only touches an originally fresh cell, so it stays fresh.
Return [2,2,1,0].`,explanation:"A BFS frontier provides the same separation between minutes while visiting each newly rotten orange once.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of cells"},example:`cells = [2, 1, 1, 0]
Output = [2, 2, 1, 0]`}],t=[{args:[[2,1,1,0]],want:[2,2,1,0]},{args:[[1,0,2]],want:[1,0,2]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
