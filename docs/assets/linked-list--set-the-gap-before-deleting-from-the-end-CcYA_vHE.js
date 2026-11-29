const e=`A sentinel at index 0 precedes a nonempty chain; links store node IDs or −1. Both walkers start at the sentinel. Given valid n, move the lead walker far enough ahead that, when it later reaches −1 while both walk together, the other walker will sit just before the nth node from the end. Return this initial lead position.

**Examples**

\`\`\`text
links = [1, 2, 3, -1]
n = 1
Output = 2
\`\`\`

\`\`\`text
links = [1, 2, 3, -1]
n = 3
Output = -1
\`\`\``,t=[{title:"Set the gap before deleting from the end",intuition:"From the deletion predecessor it takes one hop to the target and n more hops from that target through the end marker.",approach:"Open that many links of separation before walking the two cursors in lockstep.",hints:["Count the links from the node before the target all the way to null."],code:`function solve(links, n) {
    let lead = 0;
    for (let hop = 0; hop < n + 1; hop++) lead = links[lead];
    return lead;
}`,pythonCode:`def solve(links, n):
    lead = 0
    for _ in range(n + 1):
        lead = links[lead]
    return lead`,englishPseudocode:{javascript:`FUNCTION set the gap before deleting from the end
    Start the lead walker at the dummy predecessor
    Take one hop for the target plus one for each node counted from the end
    Return the resulting lead position`,python:`FUNCTION set the gap before deleting from the end
    Start the lead walker at the dummy predecessor
    Take one hop for the target plus one for each node counted from the end
    Return the resulting lead position`},walkthrough:`1. The links [1,2,3,-1] encode dummy, A, B, C. To remove the last node, n is 1.
2. Give the lead two hops: dummy to A (1), then B (2). Return 2.
3. As a check, both walkers can later move twice, leaving the lead at −1 and the trailer at B, just before C.`,pythonWalkthrough:`1. The links [1,2,3,-1] encode dummy, A, B, C. To remove the last node, n is 1.
2. Give the lead two hops: dummy to A (1), then B (2). Return 2.
3. As a check, both walkers can later move twice, leaving the lead at −1 and the trailer at B, just before C.`,explanation:"When n is the list length, the initial lead is already absent and the sentinel is already the right predecessor.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"the supplied distance from the end"},example:`links = [1, 2, 3, -1]
n = 1
Output = 2`}],n=[{args:[[1,2,3,-1],1],want:2},{args:[[1,2,3,-1],3],want:-1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
