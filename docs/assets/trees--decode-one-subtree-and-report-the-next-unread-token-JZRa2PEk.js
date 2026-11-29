const e=`Tokens contain a valid preorder encoding of a tree with null markers. Starting at a valid index, return [decoded subtree,index after its final token]. A node is [value,left,right].

**Examples**

\`\`\`text
tokens = [4, null, 6, null, null]
index = 0
Output = [[4, null, [6, null, null]], 5]
\`\`\`

\`\`\`text
tokens = [4, null, 6, null, null]
index = 1
Output = [null, 2]
\`\`\``,n=[{title:"Decode one subtree and report the next unread token",intuition:"The left subtree consumes a variable number of tokens. Its returned cursor reveals exactly where the right subtree begins.",approach:"Return the next unread index along with each reconstructed node.",hints:["A token stream does not need subtree lengths when every empty position is explicit."],code:`function solve(tokens, index) {
    let value = tokens[index];
    if (value === null) {
        return [null, index + 1];
    }
    let left = solve(tokens, index + 1);
    let right = solve(tokens, left[1]);
    return [[value, left[0], right[0]], right[1]];
}`,pythonCode:`def solve(tokens, index):
    value = tokens[index]
    if value is None:
        return [None,index+1]
    left = solve(tokens,index+1)
    right = solve(tokens,left[1])
    return [[value,left[0],right[0]],right[1]]`,englishPseudocode:{javascript:`FUNCTION decode a subtree from the current position
    If the token is empty, finish an empty branch and advance one slot
    Otherwise decode the left subtree starting after the value
    Decode the right subtree starting exactly where the left one finished
    Return the assembled node and first unread position`,python:`FUNCTION decode a subtree from the current position
    If the token is empty, finish an empty branch and advance one slot
    Otherwise decode the left subtree starting after the value
    Decode the right subtree starting exactly where the left one finished
    Return the assembled node and first unread position`},walkthrough:`1. At index 0 of [4,null,6,null,null], read root 4.
2. Left consumes the null at slot 1, so right starts at slot 2.
3. Read leaf 6 and its two nulls. Return [[4,null,[6,null,null]],5].`,pythonWalkthrough:`1. At index 0 of [4,null,6,null,null], read root 4.
2. Left consumes the null at slot 1, so right starts at slot 2.
3. Read leaf 6 and its two nulls. Return [[4,null,[6,null,null]],5].`,explanation:"A complete serialization and deserialization pair must preserve shape as well as values, including the empty tree.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of tokens consumed by this subtree, including its null markers."},example:`tokens = [4, null, 6, null, null]
index = 0
Output = [[4, null, [6, null, null]], 5]`}],t=[{args:[[4,null,6,null,null],0],want:[[4,null,[6,null,null]],5]},{args:[[4,null,6,null,null],1],want:[null,2]}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
