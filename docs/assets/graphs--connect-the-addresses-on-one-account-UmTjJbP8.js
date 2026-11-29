const e='Given one nonempty list of distinct email addresses on a single account, return [vertices, edges]. Include all the addresses as vertices. Add one undirected edge from the first address to each later one, preserving input order.\n\n**Examples**\n\n```text\nemails = ["a@x", "b@x", "c@x"]\nOutput = [["a@x", "b@x", "c@x"], [["a@x", "b@x"], ["a@x", "c@x"]]]\n```\n\n```text\nemails = ["solo@x"]\nOutput = [["solo@x"], []]\n```',n=[{title:"Connect the addresses on one account",intuition:"Making the first email a common connection puts the whole account in one connected component without listing every possible pair.",approach:"Register every email and connect each later address to the first, including isolated addresses in the vertex list.",hints:["Does a single-address account still need a vertex?"],code:`function solve(emails) {
    const edges = [];
    const first = emails[0];
    for (let i = 1; i < emails.length; i++) {
        edges.push([first, emails[i]]);
    }
    return [emails, edges];
}`,pythonCode:`def solve(emails):
    edges = []
    first = emails[0]
    for i in range(1, len(emails)):
        edges.append([first, emails[i]])
    return [emails, edges]`,englishPseudocode:{javascript:`FUNCTION connect the addresses on one account
    Keep all email addresses as vertices
    Use the first address as a common neighbor
    For each remaining address:
        Create an edge connecting it to the first
    Return the vertices and edges`,python:`FUNCTION connect the addresses on one account
    Keep all email addresses as vertices
    Use the first address as a common neighbor
    For each remaining address:
        Create an edge connecting it to the first
    Return the vertices and edges`},walkthrough:`The account lists [a@x,b@x,c@x]. Keep all three vertices.
Use a@x as the anchor. Connect it first to b@x, then c@x.
Return [["a@x","b@x","c@x"],[["a@x","b@x"],["a@x","c@x"]]].`,pythonWalkthrough:`The account lists [a@x,b@x,c@x]. Keep all three vertices.
Use a@x as the anchor. Connect it first to b@x, then c@x.
Return [["a@x","b@x","c@x"],[["a@x","b@x"],["a@x","c@x"]]].`,explanation:"An address shared by several account lists becomes the same vertex in each group of edges, joining their components transitively.",timeComplexity:"O(E)",spaceComplexity:"O(E)",variables:{E:"Number of email addresses in this account. Space includes the output edges."},example:`emails = ["a@x", "b@x", "c@x"]
Output = [["a@x", "b@x", "c@x"], [["a@x", "b@x"], ["a@x", "c@x"]]]`}],s=[{args:[["a@x","b@x","c@x"]],want:[["a@x","b@x","c@x"],[["a@x","b@x"],["a@x","c@x"]]]},{args:[["solo@x"]],want:[["solo@x"],[]]}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
