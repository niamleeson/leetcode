const e=`A successor array has a cycle reachable from start. A slow walker and a double-speed walker started together and met inside the cycle after moving. Given that meeting node, advance one walker from start and one from meeting, one link each, until they meet. Return that node.

**Examples**

\`\`\`text
links = [1, 2, 3, 2]
start = 0
meeting = 2
Output = 2
\`\`\`

\`\`\`text
links = [0]
start = 0
meeting = 0
Output = 0
\`\`\`

\`\`\`text
links = [1, 2, 3, 1]
start = 0
meeting = 3
Output = 1
\`\`\``,t=[{title:"Find the entrance after two walkers meet",intuition:"At the original meeting, the slow walker’s distance is a multiple of the cycle length. Walking the prefix length once more puts both walkers at the entrance.",approach:"Reset just one walker and advance both at the same speed.",hints:["Measure each distance around the cycle modulo its length."],code:`function solve(links, start, meeting) {
    let a = start;
    let b = meeting;
    while (a !== b) {
        a = links[a];
        b = links[b];
    }
    return a;
}`,pythonCode:`def solve(links, start, meeting):
    a = start
    b = meeting
    while a != b:
        a = links[a]
        b = links[b]
    return a`,englishPseudocode:{javascript:`FUNCTION walk to the cycle entrance
    Reset one walker to the start and leave the other at the meeting node
    While they differ, advance both one link
    Return the first slot where they coincide`,python:`FUNCTION walk to the cycle entrance
    Reset one walker to the start and leave the other at the meeting node
    While they differ, advance both one link
    Return the first slot where they coincide`},walkthrough:`1. Links [1,2,3,2] lead from 0 into the cycle 2 → 3 → 2. The double-speed meeting node is 2.
2. Start walkers at 0 and 2. After one step they are at 1 and 3.
3. After the next step both reach 2. Return 2.`,pythonWalkthrough:`1. Links [1,2,3,2] lead from 0 into the cycle 2 → 3 → 2. The double-speed meeting node is 2.
2. Start walkers at 0 and 2. After one step they are at 1 and 3.
3. After the next step both reach 2. Return 2.`,explanation:"The reset walker reaches the entrance for the first time when the other has covered the remaining distance around the cycle.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of reachable nodes."},example:`links = [1, 2, 3, 2]
start = 0
meeting = 2
Output = 2`}],n=[{args:[[1,2,3,2],0,2],want:2},{args:[[0],0,0],want:0},{args:[[1,2,3,1],0,3],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
