const e=`A preorder traversal starts the current subtree at index i. From its inorder split you know the left subtree contains leftSize nodes. Return the index of the next unread preorder value after consuming this root and its left subtree. Return the list length when there is no token left.

**Examples**

\`\`\`text
preorder = ["A", "B", "D", "C"]
i = 0
leftSize = 2
Output = 3
\`\`\`

\`\`\`text
preorder = ["A", "C"]
i = 0
leftSize = 0
Output = 1
\`\`\``,t=[{title:"Find the next root after building the left subtree",intuition:"Preorder spends one token on the parent and then one on every node in its whole left subtree.",approach:"Skip exactly the parent and the known number of left tokens. A missing left subtree spends none.",hints:["How many tokens does an empty left subtree consume?"],code:`function solve(preorder, i, leftSize) {
    return i + 1 + leftSize;
}`,pythonCode:`def solve(preorder, i, leftSize):
    return i + 1 + leftSize`,englishPseudocode:{javascript:`FUNCTION find the next root after building the left subtree
    Begin at the root token
    Move past that token and every token used by its left subtree
    Return the first unread index`,python:`FUNCTION find the next root after building the left subtree
    Begin at the root token
    Move past that token and every token used by its left subtree
    Return the first unread index`},walkthrough:`1. Preorder [A,B,D,C], current index 0. The left subtree contains B and D, so its size is 2.
2. Consume A at 0, B at 1 and D at 2. The next token is C.
3. Return index 3.`,pythonWalkthrough:`1. Preorder [A,B,D,C], current index 0. The left subtree contains B and D, so its size is 2.
2. Consume A at 0, B at 1 and D at 2. The next token is C.
3. Return index 3.`,explanation:"In the recursive builder the shared preorder index reaches the same value naturally as the left call consumes its tokens.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`preorder = ["A", "B", "D", "C"]
i = 0
leftSize = 2
Output = 3`}],n=[{args:[["A","B","D","C"],0,2],want:3},{args:[["A","C"],0,0],want:1},{args:[["A"],0,0],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
