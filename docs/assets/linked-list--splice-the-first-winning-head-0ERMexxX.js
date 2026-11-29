const n=`The two sorted input chains and the output tail are disjoint. Node i has values[i] and successor links[i], with −1 for null. Both input heads a and b exist. Splice one winning head after tail, preferring a on ties. Return [new tail, remaining a, remaining b, updated links].

**Examples**

\`\`\`text
values = [0, 2, 5, 4]
links = [-1, 2, -1, -1]
tail = 0
a = 1
b = 3
Output = [1, 2, 3, [1, 2, -1, -1]]
\`\`\`

\`\`\`text
values = [0, 8, 3]
links = [-1, -1, -1]
tail = 0
a = 1
b = 2
Output = [2, 1, -1, [2, -1, -1]]
\`\`\``,e=[{title:"Splice the first winning head",intuition:"Appending the winning head advances that input only. The node just attached becomes the new output tail.",approach:"Remember the winner, move its input cursor, and link the old tail to it.",hints:["Which input still has its original head after the append?"],code:`function solve(values, links, tail, a, b) {
    let winner;
    if (values[a] <= values[b]) {
        winner = a;
        a = links[a];
    } else {
        winner = b;
        b = links[b];
    }
    links[tail] = winner;
    return [winner, a, b, links];
}`,pythonCode:`def solve(values, links, tail, a, b):
    if values[a] <= values[b]:
        winner = a
        a = links[a]
    else:
        winner = b
        b = links[b]
    links[tail] = winner
    return [winner, a, b, links]`,englishPseudocode:{javascript:`FUNCTION splice the first winning head
    Compare the two head values
        Remember the smaller head, choosing the first on ties
        Advance only the input containing that head
    Attach the remembered node after the old tail
    Return the new tail, remaining heads and links`,python:`FUNCTION splice the first winning head
    Compare the two head values
        Remember the smaller head, choosing the first on ties
        Advance only the input containing that head
    Attach the remembered node after the old tail
    Return the new tail, remaining heads and links`},walkthrough:`1. Node 0 is the tail, node 1 has value 2, and node 3 has value 4.
2. Node 1 wins. Its successor is 2, so the a cursor moves to 2 while b stays at 3.
3. Link 0 to 1. Return [1,2,3,[1,2,-1,-1]].`,pythonWalkthrough:`1. Node 0 is the tail, node 1 has value 2, and node 3 has value 4.
2. Node 1 wins. Its successor is 2, so the a cursor moves to 2 while b stays at 3.
3. Link 0 to 1. Return [1,2,3,[1,2,-1,-1]].`,explanation:"A dummy node can serve as the first output tail, letting the first append use exactly the same operation.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`values = [0, 2, 5, 4]
links = [-1, 2, -1, -1]
tail = 0
a = 1
b = 3
Output = [1, 2, 3, [1, 2, -1, -1]]`}],t=[{args:[[0,2,5,4],[-1,2,-1,-1],0,1,3],want:[1,2,3,[1,2,-1,-1]]},{args:[[0,8,3],[-1,-1,-1],0,1,2],want:[2,1,-1,[2,-1,-1]]}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
