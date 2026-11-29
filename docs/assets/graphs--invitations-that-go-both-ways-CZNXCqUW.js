const n=`There are n people numbered from zero. An invitation is an ordered pair of distinct IDs. Return the people who invited start and also received an invitation from start, in increasing ID order. Repeated invitations have no extra effect.

**Examples**

\`\`\`text
n = 3
invitations = [[0, 2], [1, 0], [2, 0], [0, 2]]
start = 0
Output = [2]
\`\`\`

\`\`\`text
n = 2
invitations = [[0, 1]]
start = 0
Output = []
\`\`\``,t=[{title:"Invitations that go both ways",intuition:"A one-way invitation satisfies only one side of the agreement. Remember the two directions separately before deciding who qualifies.",approach:"Track invitations from the chosen person and invitations to that person separately. Collect IDs present in both lists of marks.",hints:["How would you tell an invitation from start apart from an invitation to start?"],code:`function solve(n, invitations, start) {
    const sent = Array(n).fill(false);
    const received = Array(n).fill(false);
    for (const [a, b] of invitations) {
        if (a === start) {
            sent[b] = true;
        }
        if (b === start) {
            received[a] = true;
        }
    }
    const mutual = [];
    for (let v = 0; v < n; v++) {
        if (sent[v] && received[v]) {
            mutual.push(v);
        }
    }
    return mutual;
}`,pythonCode:`def solve(n, invitations, start):
    sent = [False] * n
    received = [False] * n
    for a, b in invitations:
        if a == start:
            sent[b] = True
        if b == start:
            received[a] = True
    mutual = []
    for v in range(n):
        if sent[v] and received[v]:
            mutual.append(v)
    return mutual`,englishPseudocode:{javascript:`FUNCTION invitations that go both ways
    Begin with no outgoing or incoming matches
    For each invitation:
        If it starts with the chosen person, remember its destination
        If it ends with the chosen person, remember its sender
    Visit people by ID and collect those who appear in both groups
    Return the mutual contacts`,python:`FUNCTION invitations that go both ways
    Begin with no outgoing or incoming matches
    For each invitation:
        If it starts with the chosen person, remember its destination
        If it ends with the chosen person, remember its sender
    Visit people by ID and collect those who appear in both groups
    Return the mutual contacts`},walkthrough:`For start 0, 0→2 records outgoing 2. Then 1→0 records incoming 1.
2→0 records incoming 2. Another 0→2 changes nothing.
Only ID 2 appears in both directions. Return [2].`,pythonWalkthrough:`For start 0, 0→2 records outgoing 2. Then 1→0 records incoming 1.
2→0 records incoming 2. Another 0→2 changes nothing.
Only ID 2 appears in both directions. Return [2].`,explanation:"Separate marks ensure two copies of the same one-way invitation cannot imitate a reciprocal connection.",timeComplexity:"O(N + E)",spaceComplexity:"O(N)",variables:{N:"Number of people.",E:"Number of invitations."},example:`n = 3
invitations = [[0, 2], [1, 0], [2, 0], [0, 2]]
start = 0
Output = [2]`}],e=[{args:[3,[[0,2],[1,0],[2,0],[0,2]],0],want:[2]},{args:[2,[[0,1]],0],want:[]}],i={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,i as default,n as descriptionMarkdown,t as solutions};
