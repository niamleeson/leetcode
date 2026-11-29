const e="A machine doubled a nonnegative whole number. Given its reported result, return the predecessor when it is a whole number, or -1 when the result could not have come from doubling.\n\n**Examples**\n\n```text\nresult = 8\nOutput = 4\n```\n\n```text\nresult = 7\nOutput = -1\n```",t=[{title:"Undo one doubling step",intuition:"Doubling always produces an even number. An odd report has no integer predecessor.",hints:["Which test should come before dividing?"],approach:"Test the parity of the report and halve an even report.",explanation:"An inverse step can establish either the unique predecessor or impossibility.",code:`function solve(result) {
    if (result % 2 !== 0) return -1;
    return result / 2;
}`,pythonCode:`def solve(result):
    if result % 2 != 0:
        return -1
    return result // 2`,englishPseudocode:{javascript:`FUNCTION undo one doubling step
    If the result is odd, report that it has no predecessor.
    Otherwise return half the result.`,python:`FUNCTION undo one doubling step
    If the result is odd, report that it has no predecessor.
    Otherwise return half the result.`},walkthrough:"Eight is even. Half of eight is four, and doubling four produces eight. Return 4.",pythonWalkthrough:"Eight is even. Half of eight is four, and doubling four produces eight. Return 4.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`result = 8
Output = 4`}],n=[{args:[8],want:4},{args:[7],want:-1},{args:[0],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
