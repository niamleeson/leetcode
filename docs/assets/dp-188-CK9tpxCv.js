const t=`A root worth 4 has leaves worth 2 and 3. Return the value of each leaf's subtree, then the root's total.

The inputs are the three node values. Return [left total, right total, root total].

**Examples**

\`\`\`text
root = 4
left = 2
right = 3
Output = [2, 3, 9]
\`\`\`

\`\`\`text
root = 2
left = -1
right = 3
Output = [-1, 3, 4]
\`\`\``,e=[{title:"Add two leaves",intuition:"Each leaf’s subtree contains only itself. The root’s subtree contains its own value and the two leaf totals.",approach:"Return each leaf’s value and add both completed totals to the root.",hints:["What can a leaf contribute besides its own value?"],code:`function solve(root, left, right) {
    return [left, right, root + left + right];
}`,pythonCode:`def solve(root, left, right):
    return [left, right, root + left + right]`,englishPseudocode:{javascript:`FUNCTION add two leaves
    Take each leaf’s value as its complete subtree sum
    Add them to the root’s own value
    Return the two leaf sums followed by the root sum`,python:`FUNCTION add two leaves
    Take each leaf’s value as its complete subtree sum
    Add them to the root’s own value
    Return the two leaf sums followed by the root sum`},walkthrough:`Left leaf → 2.
Right leaf → 3.
The root adds its own 4, producing 2 + 3 + 4 = 9.
Return [2,3,9].`,pythonWalkthrough:`Left leaf → 2.
Right leaf → 3.
The root adds its own 4, producing 2 + 3 + 4 = 9.
Return [2,3,9].`,explanation:"Each node belongs to exactly one child subtree or is the root itself.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`root = 4
left = 2
right = 3
Output = [2, 3, 9]`}],o=[{args:[4,2,3],want:[2,3,9]},{args:[2,-1,3],want:[-1,3,4]}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
