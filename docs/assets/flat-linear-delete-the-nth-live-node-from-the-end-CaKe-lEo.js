const e=`Node zero is a permanent sentinel before a nonempty acyclic chain. links gives each node’s successor, or -1 at the end. Delete the nth real node from the end, with n valid. Return links after bypassing that node. Leave the bypassed node’s own successor unchanged.

**Examples**

\`\`\`text
links = [2, -1, 3, 1]
n = 2
Output = [2, -1, 1, 1]
\`\`\`

\`\`\`text
links = [1, -1]
n = 1
Output = [-1, -1]
\`\`\``,n=[{args:[[2,-1,3,1],2],want:[2,-1,1,1]},{args:[[1,-1],1],want:[-1,-1]}],t=[{title:"Delete the nth live node from the end",intuition:"Starting the lead walker one step farther than the deletion distance puts the following walker on the predecessor when the lead leaves the chain.",approach:"Place both walkers at the sentinel. Advance the lead past a gap of the requested length and one more step. Move both walkers together until the lead reaches the end marker. Change the following walker’s link to bypass its successor. Return the updated links.",hints:["Why is a sentinel useful if the first real node is removed?"],code:`function solve(links, n) {
    let lead = 0;
    for (let step = 0; step < (n + 1); step++) {
        lead = links[lead];
    }
    let pred = 0;
    while ((lead !== -1)) {
        lead = links[lead];
        pred = links[pred];
    }
    let removed = links[pred];
    links[pred] = links[removed];
    return links;
}`,pythonCode:`def solve(links, n):
    lead = 0
    for step in range(n + 1):
        lead = links[lead]
    pred = 0
    while lead != -1:
        lead = links[lead]
        pred = links[pred]
    removed = links[pred]
    links[pred] = links[removed]
    return links`,englishPseudocode:{javascript:`FUNCTION delete the nth live node from the end
    Place both walkers at the sentinel
    Advance the lead past a gap of the requested length and one more step
    Move both walkers together until the lead reaches the end marker
    Change the following walker’s link to bypass its successor
    Return the updated links`,python:`FUNCTION delete the nth live node from the end
    Place both walkers at the sentinel
    Advance the lead past a gap of the requested length and one more step
    Move both walkers together until the lead reaches the end marker
    Change the following walker’s link to bypass its successor
    Return the updated links`},walkthrough:`1. For links [2,-1,3,1] the real chain is 2 → 3 → 1. Remove the second node from the end.
2. From sentinel 0 move the lead three links to 1. Move both once: the lead ends and the predecessor becomes 2.
3. Node 2 now points past 3 to 1. Return [2,-1,1,1].`,pythonWalkthrough:`1. For links [2,-1,3,1] the real chain is 2 → 3 → 1. Remove the second node from the end.
2. From sentinel 0 move the lead three links to 1. Move both once: the lead ends and the predecessor becomes 2.
3. Node 2 now points past 3 to 1. Return [2,-1,1,1].`,explanation:"The permanent predecessor also handles removal of the first node. Numbered node IDs may occur in any order.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of real nodes"},example:`links = [2, -1, 3, 1]
n = 2
Output = [2, -1, 1, 1]`}],s={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
