const e="A value is either a number or a one-element list containing a number. Return the number.\n\n**Examples**\n\n```text\nvalue = [7]\nOutput = 7\n```\n\n```text\nvalue = 3\nOutput = 3\n```",n=[{title:"Read a number or open its wrapper",intuition:"First identify the shape. A plain number is already the answer.",approach:"Check whether the value is a list. Open its only slot if it is, or use the number directly.",hints:["Which input has no remaining layer to open?"],code:`function solve(value) {
    return Array.isArray(value) ? value[0] : value;
}`,pythonCode:`def solve(value):
    return value[0] if isinstance(value, list) else value`,englishPseudocode:{javascript:`FUNCTION read a number or open its wrapper
    If a list wraps the number, open its one slot
    Otherwise use the number directly
    Return the exposed number`,python:`FUNCTION read a number or open its wrapper
    If a list wraps the number, open its one slot
    Otherwise use the number directly
    Return the exposed number`},walkthrough:`The input [7] is a list. Its only slot contains 7.
Return 7.`,pythonWalkthrough:`The input [7] is a list. Its only slot contains 7.
Return 7.`,explanation:"The input contract permits exactly one wrapper here, so opening that slot finishes the job.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = [7]
Output = 7`}],t=[{args:[[7]],want:7},{args:[3],want:3},{args:[[0]],want:0}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
