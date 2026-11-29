const e=`Two disjoint acyclic chains cover all supplied nodes and are each sorted by value. Their heads are a and b, with -1 for empty. Reuse the nodes and prefer the first chain on ties. Return [merged head, updated links].

**Examples**

\`\`\`text
values = [2, 3, 2, 4]
links = [1, -1, 3, -1]
a = 0
b = 2
Output = [0, [2, 3, 1, -1]]
\`\`\`

\`\`\`text
values = []
links = []
a = -1
b = -1
Output = [-1, []]
\`\`\``,n=[{args:[[2,3,2,4],[1,-1,3,-1],0,2],want:[0,[2,3,1,-1]]},{args:[[],[],-1,-1],want:[-1,[]]}],a=[{title:"Merge two complete sorted chains",intuition:"After choosing the head, repeat the same smaller-head decision at the output tail. As soon as one input empties, its partner’s remaining links are already in order.",approach:"If one input is empty, return the other chain. Choose the smaller head, preferring the first input on a tie, and advance that input. While both inputs have a head. Join the remaining chain to the tail and return the head and links.",hints:["When can the remainder be attached with just one changed link?"],code:`function solve(values, links, a, b) {
    if (a === -1) return [b, links];
    if (b === -1) return [a, links];
    let head;
    if (values[a] <= values[b]) {
        head = a;
        a = links[a];
    } else {
        head = b;
        b = links[b];
    }
    let tail = head;
    while (a !== -1 && b !== -1) {
        if (values[a] <= values[b]) {
            links[tail] = a;
            a = links[a];
        } else {
            links[tail] = b;
            b = links[b];
        }
        tail = links[tail];
    }
    links[tail] = a === -1 ? b : a;
    return [head, links];
}`,pythonCode:`def solve(values, links, a, b):
    if a == -1:
        return [b, links]
    if b == -1:
        return [a, links]
    if values[a] <= values[b]:
        head = a
        a = links[a]
    else:
        head = b
        b = links[b]
    tail = head
    while a != -1 and b != -1:
        if values[a] <= values[b]:
            links[tail] = a
            a = links[a]
        else:
            links[tail] = b
            b = links[b]
        tail = links[tail]
    links[tail] = b if a == -1 else a
    return [head, links]`,englishPseudocode:{javascript:`FUNCTION merge two complete sorted chains
    If one input is empty, return the other chain
    Choose the smaller head, preferring the first input on a tie, and advance that input
    While both inputs have a head:
        Append the smaller head and advance only its input
        Move the merged tail onto the appended node
    Join the remaining chain to the tail and return the head and links`,python:`FUNCTION merge two complete sorted chains
    If one input is empty, return the other chain
    Choose the smaller head, preferring the first input on a tie, and advance that input
    While both inputs have a head:
        Append the smaller head and advance only its input
        Move the merged tail onto the appended node
    Join the remaining chain to the tail and return the head and links`},walkthrough:`1. With values [2,3,2,4], merge chain 0 → 1 and chain 2 → 3. Tied heads both hold 2, so start at 0.
2. Append 2 from the second chain, then 1 from the first. The first chain is now empty.
3. Attach 3. Return [0,[2,3,1,-1]].`,pythonWalkthrough:`1. With values [2,3,2,4], merge chain 0 → 1 and chain 2 → 3. Tied heads both hold 2, so start at 0.
2. Append 2 from the second chain, then 1 from the first. The first chain is now empty.
3. Attach 3. Return [0,[2,3,1,-1]].`,explanation:"Each chosen head is no larger than any remaining input node. Preferring the first chain on ties preserves order across duplicate keys.",timeComplexity:"O(N + M)",spaceComplexity:"O(1)",variables:{N:"length of the first chain",M:"length of the second chain"},example:`values = [2, 3, 2, 4]
links = [1, -1, 3, -1]
a = 0
b = 2
Output = [0, [2, 3, 1, -1]]`}],t={descriptionMarkdown:e,cases:n,solutions:a};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
