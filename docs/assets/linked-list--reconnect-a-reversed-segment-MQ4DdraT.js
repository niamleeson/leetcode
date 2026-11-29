const e=`A middle segment has already been reversed internally. pred is a real node before the segment, first is the old first node, last is the old last node, and after is its original successor (possibly -1). Reconnect both outer boundaries and return links.

**Examples**

\`\`\`text
links = [1, 0, 1, -1]
pred = 0
first = 1
last = 2
after = 3
Output = [2, 3, 1, -1]
\`\`\`

\`\`\`text
links = [1, -1]
pred = 0
first = 1
last = 1
after = -1
Output = [1, -1]
\`\`\``,n=[{title:"Reconnect a reversed segment",intuition:"Reversing swaps the roles of the old first and old last nodes.",approach:"Attach the old last node to the prefix and the old first node to the suffix.",hints:["Label the four boundary nodes before changing any links."],code:`function solve(links, pred, first, last, after) {
    links[pred] = last;
    links[first] = after;
    return links;
}`,pythonCode:`def solve(links, pred, first, last, after):
    links[pred] = last
    links[first] = after
    return links`,englishPseudocode:{javascript:`FUNCTION reconnect a reversed block
    Point the predecessor to the block’s new first node
    Point the block’s new last node to the untouched suffix
    Return the repaired links`,python:`FUNCTION reconnect a reversed block
    Point the predecessor to the block’s new first node
    Point the block’s new last node to the untouched suffix
    Return the repaired links`},walkthrough:`1. The desired block is nodes 1 and 2. Internally node 2 now points to 1.
2. Point predecessor 0 to node 2.
3. Point old first node 1 to suffix node 3. Return [2,3,1,-1].`,pythonWalkthrough:`1. The desired block is nodes 1 and 2. Internally node 2 now points to 1.
2. Point predecessor 0 to node 2.
3. Point old first node 1 to suffix node 3. Return [2,3,1,-1].`,explanation:"The same two boundary writes are needed whether the reversed block has two nodes or many.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`links = [1, 0, 1, -1]
pred = 0
first = 1
last = 2
after = 3
Output = [2, 3, 1, -1]`}],t=[{args:[[1,0,1,-1],0,1,2,3],want:[2,3,1,-1]},{args:[[1,-1],0,1,1,-1],want:[1,-1]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
