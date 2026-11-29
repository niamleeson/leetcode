const e=`In a finite chain, lead and trail are already positioned with lead ahead. Move both one hop at a time until lead reaches -1. Return trail.

**Examples**

\`\`\`text
links = [1, 2, 3, -1]
lead = 2
trail = 0
Output = 2
\`\`\`

\`\`\`text
links = [1, -1]
lead = -1
trail = 0
Output = 0
\`\`\``,t=[{title:"Preserve a fixed gap",intuition:"Equal-speed movement preserves the initial number of hops between walkers.",approach:"Advance both walkers until the leader falls off the chain.",hints:["Use the leading walker to detect the boundary."],code:`function solve(links, lead, trail) {
    while (lead !== -1) {
        lead = links[lead];
        trail = links[trail];
    }
    return trail;
}`,pythonCode:`def solve(links, lead, trail):
    while lead != -1:
        lead = links[lead]
        trail = links[trail]
    return trail`,englishPseudocode:{javascript:`FUNCTION move two walkers with a fixed gap
    While the leading walker can advance:
        Move the leader one link
        Move the trailer one link
    Return the trailer when the leader passes the tail`,python:`FUNCTION move two walkers with a fixed gap
    While the leading walker can advance:
        Move the leader one link
        Move the trailer one link
    Return the trailer when the leader passes the tail`},walkthrough:`1. In [1,2,3,-1], start lead at 2 and trail at 0.
2. One move puts them at 3 and 1.
3. The next puts them at the end and 2. Return node 2.`,pythonWalkthrough:`1. In [1,2,3,-1], start lead at 2 and trail at 0.
2. One move puts them at 3 and 1.
3. The next puts them at the end and 2. Return node 2.`,explanation:"Set the gap in advance to locate a node by distance from the tail without measuring the full length.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of hops remaining for the leader."},example:`links = [1, 2, 3, -1]
lead = 2
trail = 0
Output = 2`}],n=[{args:[[1,2,3,-1],2,0],want:2},{args:[[1,-1],-1,0],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
