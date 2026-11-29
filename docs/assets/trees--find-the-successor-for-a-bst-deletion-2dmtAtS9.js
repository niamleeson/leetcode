const e="Given a nonempty right subtree in [value,left,right] form, return its smallest value. This is the successor of a node with two children.\n\n**Examples**\n\n```text\nnode = [9, [7, null, null], null]\nOutput = 7\n```\n\n```text\nnode = [4, null, null]\nOutput = 4\n```",t=[{title:"Find the successor for a BST deletion",intuition:"Within a BST, a smaller candidate lies to the left whenever that branch exists.",approach:"Find the leftmost node in the original node’s right subtree.",hints:["A successor comes immediately after the deleted node in sorted order."],code:`function solve(node) {
    let current = node;
    while (current[1] !== null) {
        current = current[1];
    }
    return current[0];
}`,pythonCode:`def solve(node):
    current = node
    while current[1] is not None:
        current = current[1]
    return current[0]`,englishPseudocode:{javascript:`FUNCTION find the smallest value on the right
    Start at the right subtree’s root
    While a left child exists, descend to it
    Return the first value with no smaller left child`,python:`FUNCTION find the smallest value on the right
    Start at the right subtree’s root
    While a left child exists, descend to it
    Return the first value with no smaller left child`},walkthrough:`1. Right subtree root 9 has left child 7 with no left child.
2. Walk from 9 to 7 and stop.
3. Return 7.`,pythonWalkthrough:`1. Right subtree root 9 has left child 7 with no left child.
2. Walk from 9 to 7 and stop.
3. Return 7.`,explanation:"Copying that value into the original node leaves one extra occurrence to remove from the right subtree.",timeComplexity:"O(H)",spaceComplexity:"O(1)",variables:{H:"Height of the tree."},example:`node = [9, [7, null, null], null]
Output = 7`}],n=[{args:[[9,[7,null,null],null]],want:7},{args:[[4,null,null]],want:4}],l={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,l as default,e as descriptionMarkdown,t as solutions};
