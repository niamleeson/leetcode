const n=`n stations begin isolated. For each undirected link [a,b], return how many connected groups remain after adding it. IDs run from zero through n minus one. Repeated links are allowed.

**Examples**

\`\`\`text
n = 4
links = [[0, 1], [1, 2], [0, 2]]
Output = [3, 2, 2]
\`\`\`

\`\`\`text
n = 0
links = []
Output = []
\`\`\``,e=[{title:"Count groups after every new link",intuition:"An edge merges two groups only when its endpoints have different representatives.",hints:["Should a repeated link change the total again?"],approach:"Start with one group per station. Record the count after each union attempt.",explanation:"Attaching roots preserves all older connections. Path shortening changes representatives’ routes without splitting a group.",code:`function solve(n, links) {
    const parent = Array.from({length: n}, (_, i) => i);
    function root(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    let count = n;
    const answer = [];
    for (const [x, y] of links) {
        const a = root(x), b = root(y);
        if (a !== b) {
            parent[b] = a;
            count--;
        }
        answer.push(count);
    }
    return answer;
}`,pythonCode:`def solve(n, links):
    parent = list(range(n))
    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    count = n
    answer = []
    for x, y in links:
        a, b = root(x), root(y)
        if a != b:
            parent[b] = a
            count -= 1
        answer.append(count)
    return answer`,englishPseudocode:{javascript:`FUNCTION count groups after every new link
    Give each station its own group
    FUNCTION find a representative:
        Climb parent links, shortening the route as you go
        Return the root reached
    For each new link:
        Find both representatives
        When they differ, attach one root under the other and subtract one group
        Record the current group count
    Return the recorded counts`,python:`FUNCTION count groups after every new link
    Give each station its own group
    FUNCTION find a representative:
        Climb parent links, shortening the route as you go
        Return the root reached
    For each new link:
        Find both representatives
        When they differ, attach one root under the other and subtract one group
        Record the current group count
    Return the recorded counts`},walkthrough:"Begin with four groups. Link 0–1 gives three groups. Link 1–2 gives two. Link 0–2 stays in the same group, so two remain. Return [3, 2, 2].",pythonWalkthrough:"Begin with four groups. Link 0–1 gives three groups. Link 1–2 gives two. Link 0–2 stays in the same group, so two remain. Return [3, 2, 2].",timeComplexity:"O(V + E * (V + 1))",spaceComplexity:"O(V + E)",variables:{V:"number of stations; one root lookup costs at most V steps",E:"number of added links and output counts"},example:`n = 4
links = [[0, 1], [1, 2], [0, 2]]
Output = [3, 2, 2]`}],t=[{args:[4,[[0,1],[1,2],[0,2]]],want:[3,2,2]},{args:[0,[]],want:[]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
