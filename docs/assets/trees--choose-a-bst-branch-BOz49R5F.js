const t=`Given a BST root value and a requested distinct key or the root itself, return "left", "right", or "found".

**Examples**

\`\`\`text
root = 8
key = 3
Output = "left"
\`\`\`

\`\`\`text
root = 8
key = 8
Output = "found"
\`\`\`

\`\`\`text
root = 8
key = 10
Output = "right"
\`\`\``,e=[{title:"Choose a BST branch",intuition:"BST order excludes one entire subtree with a single comparison.",approach:"Compare the key with the root and choose the unique possible branch.",hints:["Which values are allowed below the left child?"],code:`function solve(root, key) {
    if (key < root) {
        return "left";
    }
    if (key > root) {
        return "right";
    }
    return "found";
}`,pythonCode:`def solve(root, key):
    if key < root:
        return "left"
    if key > root:
        return "right"
    return "found"`,englishPseudocode:{javascript:`FUNCTION choose a search branch
    If the key is smaller than the root, go left
    If it is larger, go right
    Otherwise report a match`,python:`FUNCTION choose a search branch
    If the key is smaller than the root, go left
    If it is larger, go right
    Otherwise report a match`},walkthrough:`1. At root 8, key 3 is smaller.
2. Only the left subtree can contain 3. Return left.`,pythonWalkthrough:`1. At root 8, key 3 is smaller.
2. Only the left subtree can contain 3. Return left.`,explanation:"During insertion, the first missing child on this path is where the new node belongs.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`root = 8
key = 3
Output = "left"`}],n=[{args:[8,3],want:"left"},{args:[8,8],want:"found"},{args:[8,10],want:"right"}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
