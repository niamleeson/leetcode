const t=`links gives each node’s successor or -1 at the end. Starting at a valid node, decide whether the reachable chain contains a cycle.

**Examples**

\`\`\`text
links = [1, 2, 1]
start = 0
Output = true
\`\`\`

\`\`\`text
links = [1, -1]
start = 0
Output = false
\`\`\``,e=[{title:"Find a cycle with two walkers",intuition:"On a loop, the faster walker gains one place on the slower walker each turn until they meet.",approach:"Start both at the same node and compare their positions only after moving. Stop if fast runs out of links.",hints:["What would happen if you compared their starting positions?"],code:`function solve(links, start) {
    let slow = start;
    let fast = start;
    while (fast !== -1 && links[fast] !== -1) {
        slow = links[slow];
        fast = links[links[fast]];
        if (slow === fast) return true;
    }
    return false;
}`,pythonCode:`def solve(links, start):
    slow = fast = start
    while fast != -1 and links[fast] != -1:
        slow = links[slow]
        fast = links[links[fast]]
        if slow == fast:
            return True
    return False`,englishPseudocode:{javascript:`FUNCTION find a cycle with two walkers
    Start both walkers at the beginning
    While the fast walker can take two hops:
        Move the slower walker once and the faster walker twice
        If they now share a node, report a cycle
    Report that the chain ends`,python:`FUNCTION find a cycle with two walkers
    Start both walkers at the beginning
    While the fast walker can take two hops:
        Move the slower walker once and the faster walker twice
        If they now share a node, report a cycle
    Report that the chain ends`},walkthrough:`1. From 0 in [1, 2, 1], slow and fast start at 0.
2. Turn one takes slow to 1 and fast through 1 to 2.
3. Turn two takes slow to 2 and fast through 1 back to 2.
4. Return true.`,pythonWalkthrough:`1. From 0 in [1, 2, 1], slow and fast start at 0.
2. Turn one takes slow to 1 and fast through 1 to 2.
3. Turn two takes slow to 2 and fast through 1 back to 2.
4. Return true.`,explanation:"In a chain without a loop the fast walker reaches the end first. In a cycle it eventually catches the slow walker.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of reachable nodes"},example:`links = [1, 2, 1]
start = 0
Output = true`}],n=[{args:[[1,2,1],0],want:!0},{args:[[1,-1],0],want:!1},{args:[[0],0],want:!0}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
