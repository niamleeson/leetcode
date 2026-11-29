const n=`Return [incoming, outgoing] for person p in a list of distinct directed trust links.

**Examples**

\`\`\`text
links = [[1, 3], [2, 3], [3, 1]]
p = 3
Output = [2, 1]
\`\`\`

\`\`\`text
links = []
p = 1
Output = [0, 0]
\`\`\``,t=[{title:"Count links entering and leaving",intuition:"Entering and leaving answer different questions about the same person.",approach:"Keep one count for each endpoint role.",hints:["Can being trusted tell you whether that person trusts someone else?"],code:`function solve(links, p) {
    let incoming = 0;
    let outgoing = 0;
    for (const [a, b] of links) {
        if (b === p) incoming++;
        if (a === p) outgoing++;
    }
    return [incoming, outgoing];
}`,pythonCode:`def solve(links, p):
    incoming = 0
    outgoing = 0
    for a, b in links:
        if b == p:
            incoming += 1
        if a == p:
            outgoing += 1
    return [incoming, outgoing]`,englishPseudocode:{javascript:`FUNCTION count links entering and leaving
    Begin both counts at zero
    For each link:
        Count a destination match as incoming
        Count a source match as outgoing
    Return both counts`,python:`FUNCTION count links entering and leaving
    Begin both counts at zero
    For each link:
        Count a destination match as incoming
        Count a source match as outgoing
    Return both counts`},walkthrough:`Links [[1,3],[2,3],[3,1]], person 3.
The counts change to [1,0], [2,0], then [2,1].`,pythonWalkthrough:`Links [[1,3],[2,3],[3,1]], person 3.
The counts change to [1,0], [2,0], then [2,1].`,explanation:"A judge among N people has N minus one incoming links and zero outgoing links.",timeComplexity:"O(E)",spaceComplexity:"O(1)",variables:{E:"number of links"},example:`links = [[1, 3], [2, 3], [3, 1]]
p = 3
Output = [2, 1]`}],o=[{args:[[[1,3],[2,3],[3,1]],3],want:[2,1]},{args:[[],1],want:[0,0]}],i={descriptionMarkdown:n,solutions:t,cases:o};export{o as cases,i as default,n as descriptionMarkdown,t as solutions};
