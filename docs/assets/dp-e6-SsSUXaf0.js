const e=`A traveler started at A and has visited A, B and C. Compare two histories ending at B and C. B to D costs 1 and C to D costs 6. What else besides the visited cities determines the next cost?

All supplied endpoints have an edge into the destination. Return those edge costs in the supplied endpoint order.

**Examples**

\`\`\`text
endpoints = ["B", "C"]
edges = {"B": {"D": 1}, "C": {"D": 6}}
destination = "D"
Output = [1, 6]
\`\`\`

\`\`\`text
endpoints = ["A"]
edges = {"A": {"B": 2}}
destination = "B"
Output = [2]
\`\`\``,t=[{title:"Keep the last city",intuition:"A route can use only an edge leaving its current endpoint, even if its set of visited cities is known.",approach:"Read the price of reaching the destination from each possible final city.",hints:["Which city do you leave when adding one final edge?"],code:`function solve(endpoints, edges, destination) {
    return endpoints.map(last => edges[last][destination]);
}`,pythonCode:`def solve(endpoints, edges, destination):
    return [edges[last][destination] for last in endpoints]`,englishPseudocode:{javascript:`FUNCTION price the next move from each possible endpoint
    For each history, find the edge from its last city to the destination
    Return those costs in history order`,python:`FUNCTION price the next move from each possible endpoint
    For each history, find the edge from its last city to the destination
    Return those costs in history order`},walkthrough:`The first route ends at B and B to D costs 1.
The other route ends at C and C to D costs 6.
Return [1, 6].`,pythonWalkthrough:`The first route ends at B and B to D costs 1.
The other route ends at C and C to D costs 6.
Return [1, 6].`,explanation:"Remembering the visited set alone loses the endpoint needed to price the extension.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of route endpoints supplied."},example:`endpoints = ["B", "C"]
edges = {"B": {"D": 1}, "C": {"D": 6}}
destination = "D"
Output = [1, 6]`}],n=[{args:[["B","C"],{B:{D:1},C:{D:6}},"D"],want:[1,6]},{args:[["A"],{A:{B:2}},"B"],want:[2]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
