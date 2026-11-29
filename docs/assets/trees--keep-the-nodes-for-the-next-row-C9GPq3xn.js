const e='A tree row contains nested [label,left,right] nodes from left to right, using null for absent children. Return [the row’s display labels,the child nodes for the next row]. Keep the actual child nodes so another round can read their children.\n\n**Examples**\n\n```text\nrow = [["B", ["D", null, null], null], ["C", null, null]]\nOutput = [["B", "C"], [["D", null, null]]]\n```\n\n```text\nrow = []\nOutput = [[], []]\n```',n=[{title:"Keep the nodes for the next row",intuition:"A row’s visible values are final output. Its child node references are the work still to come.",approach:"Process just the supplied row, collecting its labels and the next complete layer separately.",hints:["What would be lost if the next row stored only labels?"],code:`function solve(row) {
    const labels = [];
    const next = [];
    for (const [label, left, right] of row) {
        labels.push(label);
        if (left !== null) next.push(left);
        if (right !== null) next.push(right);
    }
    return [labels, next];
}`,pythonCode:`def solve(row):
    labels = []
    following = []
    for label, left, right in row:
        labels.append(label)
        if left is not None:
            following.append(left)
        if right is not None:
            following.append(right)
    return [labels, following]`,englishPseudocode:{javascript:`FUNCTION keep the nodes for the next row
    For each node in the current row:
        Save its label in the row output
        Save its existing children in left-to-right order for later
    Return the finished labels and the pending child nodes`,python:`FUNCTION keep the nodes for the next row
    For each node in the current row:
        Save its label in the row output
        Save its existing children in left-to-right order for later
    Return the finished labels and the pending child nodes`},walkthrough:`1. The row holds B with left child D, then leaf C.
2. Record B and C in the current labels. Save the complete D node separately; C has no children.
3. Return [["B","C"],[["D",null,null]]]. Processing that next row would display D alone.`,pythonWalkthrough:`1. The row holds B with left child D, then leaf C.
2. Record B and C in the current labels. Save the complete D node separately; C has no children.
3. Return [["B","C"],[["D",null,null]]]. Processing that next row would display D alone.`,explanation:"In a single queue, snapshotting its size before a round achieves the same separation.",timeComplexity:"O(W)",spaceComplexity:"O(W)",variables:{W:"number of nodes in the supplied row"},example:`row = [["B", ["D", null, null], null], ["C", null, null]]
Output = [["B", "C"], [["D", null, null]]]`}],l=[{args:[[["B",["D",null,null],null],["C",null,null]]],want:[["B","C"],[["D",null,null]]]},{args:[[]],want:[[],[]]}],t={descriptionMarkdown:e,solutions:n,cases:l};export{l as cases,t as default,e as descriptionMarkdown,n as solutions};
