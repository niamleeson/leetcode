const n="For a tree of [value,left,right] nodes, return preorder tokens including null for every absent branch.\n\n**Examples**\n\n```text\nroot = [3, null, [4, null, null]]\nOutput = [3, null, 4, null, null]\n```\n\n```text\nroot = null\nOutput = [null]\n```",e=[{title:"Preserve missing children in preorder",intuition:"Without empty markers, a single child could have been on either side.",approach:"Record one token at every visited position, including missing branches.",hints:["A missing branch still needs to occupy a token."],code:`function solve(root) {
    let tokens = [];
    function visit(node) {
        if (node === null) {
            tokens.push(null);
            return;
        }
        tokens.push(node[0]);
        visit(node[1]);
        visit(node[2]);
    }
    visit(root);
    return tokens;
}`,pythonCode:`def solve(root):
    tokens = []
    def visit(node):
        if node is None:
            tokens.append(None)
            return
        tokens.append(node[0])
        visit(node[1])
        visit(node[2])
    visit(root)
    return tokens`,englishPseudocode:{javascript:`FUNCTION encode the shape in preorder
    Create an empty token stream
    To visit a position:
        If empty, record an empty marker and stop that visit
        Otherwise record its value, then visit the left and right positions
    Visit the root and return the stream`,python:`FUNCTION encode the shape in preorder
    Create an empty token stream
    To visit a position:
        If empty, record an empty marker and stop that visit
        Otherwise record its value, then visit the left and right positions
    Visit the root and return the stream`},walkthrough:`1. Root 3 has no left child and a right leaf 4.
2. Record 3, null, then 4.
3. The leaf has two missing children. Return [3,null,4,null,null].`,pythonWalkthrough:`1. Root 3 has no left child and a right leaf 4.
2. Record 3, null, then 4.
3. The leaf has two missing children. Return [3,null,4,null,null].`,explanation:"A decoder consumes one token for a position. A value promises exactly two more child positions, while a null token closes that branch.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of nonempty tree nodes, with one marker per absent child."},example:`root = [3, null, [4, null, null]]
Output = [3, null, 4, null, null]`}],t=[{args:[[3,null,[4,null,null]]],want:[3,null,4,null,null]},{args:[null],want:[null]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
