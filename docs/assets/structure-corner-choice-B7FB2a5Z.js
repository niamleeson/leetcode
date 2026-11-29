const e=`Rows and columns of a matrix increase from left to right and top to bottom. You are looking at the top-right corner of the remaining rectangle. Given its value and the target, return "found", "left", or "down" for the next action.

**Examples**

\`\`\`text
value = 7
target = 4
Output = "left"
\`\`\`

\`\`\`text
value = 7
target = 9
Output = "down"
\`\`\``,t=[{title:"Eliminate a row or column at one corner",intuition:"At the top-right corner the rest of this row is no larger and the rest of this column is no smaller.",hints:["If the corner is too large, can any cell below it in the same column match?"],approach:"On equality stop. Otherwise discard the column when the corner is too large or the row when it is too small.",explanation:"The two orderings provide different safe exclusions at the same corner.",code:`function solve(value, target) {
    if (value === target) return "found";
    if (value > target) return "left";
    return "down";
}`,pythonCode:`def solve(value, target):
    if value == target:
        return "found"
    if value > target:
        return "left"
    return "down"`,englishPseudocode:{javascript:`FUNCTION eliminate a row or column at one corner
    If the corner matches, report success.
    If it exceeds the target, discard this column and move left.
    Otherwise discard this row and move down.`,python:`FUNCTION eliminate a row or column at one corner
    If the corner matches, report success.
    If it exceeds the target, discard this column and move left.
    Otherwise discard this row and move down.`},walkthrough:`The corner holds 7 and the target is 4.
Every entry below 7 in this column is at least 7. Discard the column. Return "left".`,pythonWalkthrough:`The corner holds 7 and the target is 4.
Every entry below 7 in this column is at least 7. Discard the column. Return "left".`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 7
target = 4
Output = "left"`}],n=[{args:[7,4],want:"left"},{args:[7,9],want:"down"},{args:[7,7],want:"found"}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
