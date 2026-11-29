const e="A tree display is supplied as rows of values already arranged left to right. Rows are nonempty, but there may be no rows. Return the one visible value per row when photographed from the left.\n\n**Examples**\n\n```text\nrows = [[8], [3, 9], [4, 7]]\nOutput = [8, 3, 4]\n```\n\n```text\nrows = []\nOutput = []\n```",t=[{title:"Photograph a display from the left",intuition:"The nearest value to a left-side viewer is the leftmost value at each depth.",approach:"Read the first value of every already-ordered row.",hints:["Which end of a left-to-right row touches a viewer on its left?"],code:`function solve(rows) {
    return rows.map(row => row[0]);
}`,pythonCode:`def solve(rows):
    return [row[0] for row in rows]`,englishPseudocode:{javascript:`FUNCTION photograph a display from the left
    For every row from shallowest to deepest:
        Save the value nearest the left side
    Return those values in depth order`,python:`FUNCTION photograph a display from the left
    For every row from shallowest to deepest:
        Save the value nearest the left side
    Return those values in depth order`},walkthrough:`1. Rows [[8],[3,9],[4,7]]. Row one contributes 8.
2. The next rows contribute 3 and 4 respectively.
3. Return [8,3,4].`,pythonWalkthrough:`1. Rows [[8],[3,9],[4,7]]. Row one contributes 8.
2. The next rows contribute 3 and 4 respectively.
3. Return [8,3,4].`,explanation:"The viewing side changes which row boundary you read, while the partition into depths stays the same.",timeComplexity:"O(R)",spaceComplexity:"O(R)",variables:{R:"number of supplied rows"},example:`rows = [[8], [3, 9], [4, 7]]
Output = [8, 3, 4]`}],o=[{args:[[[8],[3,9],[4,7]]],want:[8,3,4]},{args:[[]],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
