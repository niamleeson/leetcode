const e=`Child summaries are heights or -1 when a child subtree is already unbalanced. Return the parent height if both children are balanced and their heights differ by at most one. Otherwise return -1.

**Examples**

\`\`\`text
left = 3
right = 1
Output = -1
\`\`\`

\`\`\`text
left = 2
right = 1
Output = 3
\`\`\`

\`\`\`text
left = -1
right = 1
Output = -1
\`\`\``,t=[{title:"Propagate a balance failure",intuition:"The parent needs both descendant validity and local height information.",approach:"Check child failures, then the local height gap, and only then compute a height.",hints:["Use a result that cannot be a real height to mark failure."],code:`function solve(left, right) {
    if (left === -1 || right === -1) {
        return -1;
    }
    if (Math.abs(left - right) > 1) {
        return -1;
    }
    return 1 + Math.max(left, right);
}`,pythonCode:`def solve(left, right):
    if left == -1 or right == -1:
        return -1
    if abs(left-right) > 1:
        return -1
    return 1 + max(left,right)`,englishPseudocode:{javascript:`FUNCTION summarize balance at a parent
    If a child already failed, pass the failure upward
    If the children differ in height by more than one, report failure here
    Otherwise return the ordinary parent height`,python:`FUNCTION summarize balance at a parent
    If a child already failed, pass the failure upward
    If the children differ in height by more than one, report failure here
    Otherwise return the ordinary parent height`},walkthrough:`1. Left height 3 and right height 1 are both valid summaries.
2. Their difference is 2, exceeding the allowed gap.
3. Return -1.`,pythonWalkthrough:`1. Left height 3 and right height 1 are both valid summaries.
2. Their difference is 2, exceeding the allowed gap.
3. Return -1.`,explanation:"A single postorder traversal can check balance while computing heights once per node.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 3
right = 1
Output = -1`}],n=[{args:[3,1],want:-1},{args:[2,1],want:3},{args:[-1,1],want:-1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
