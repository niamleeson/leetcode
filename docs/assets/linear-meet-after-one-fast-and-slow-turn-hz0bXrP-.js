const e=`Each entry in links gives the next node index or -1 for the end. Both starting indices are valid. Move slow once and fast twice. Return true if they finish on the same actual node.

**Examples**

\`\`\`text
links = [1, 2, 1]
slow = 1
fast = 2
Output = true
\`\`\`

\`\`\`text
links = [-1]
slow = 0
fast = 0
Output = false
\`\`\``,n=[{title:"Meet after one fast and slow turn",intuition:"A faster walker can close a gap in a cycle. Reaching the end stops a walk.",approach:"Take one safe hop for slow and two for fast, then compare their destinations.",hints:["Do two end markers count as a meeting?"],code:`function solve(links, slow, fast) {
    const hop = node => node === -1 ? -1 : links[node];
    slow = hop(slow);
    fast = hop(hop(fast));
    return slow !== -1 && slow === fast;
}`,pythonCode:`def solve(links, slow, fast):
    def hop(node):
        return -1 if node == -1 else links[node]
    slow = hop(slow)
    fast = hop(hop(fast))
    return slow != -1 and slow == fast`,englishPseudocode:{javascript:`FUNCTION meet after one fast and slow turn
    A hop follows the link or stays at the end if the chain is over
    Move the slower walker one hop
    Move the faster walker two hops
    Report whether both walkers reached the same real node`,python:`FUNCTION meet after one fast and slow turn
    A hop follows the link or stays at the end if the chain is over
    Move the slower walker one hop
    Move the faster walker two hops
    Report whether both walkers reached the same real node`},walkthrough:`1. Links [1, 2, 1], slow starts at 1 and fast at 2.
2. Slow follows 1 → 2.
3. Fast follows 2 → 1 → 2.
4. Both finish at node 2.
5. Return true.`,pythonWalkthrough:`1. Links [1, 2, 1], slow starts at 1 and fast at 2.
2. Slow follows 1 → 2.
3. Fast follows 2 → 1 → 2.
4. Both finish at node 2.
5. Return true.`,explanation:"The end marker can be shared by walkers in an ordinary terminating chain. Only a shared node counts.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`links = [1, 2, 1]
slow = 1
fast = 2
Output = true`}],t=[{args:[[1,2,1],1,2],want:!0},{args:[[-1],0,0],want:!1},{args:[[1,2,-1],0,0],want:!1}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
