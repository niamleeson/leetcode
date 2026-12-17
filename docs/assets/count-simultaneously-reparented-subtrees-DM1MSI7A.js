const e='Write `solve(parent, s)` for a tree rooted at 0, where parent[0] is −1 and each node carries its lowercase letter from s. Using the original tree for every decision, move each nonroot node to its nearest ancestor with the same letter if one exists. Return the final subtree size at every node, including the node itself. Node IDs need not increase along a path.\n\n**Examples**\n\n```text\nparent = [-1,0,1,1]\ns = "abaa"\nOutput = [4,1,1,1]\n```\n\n```text\nparent = [-1,2,0]\ns = "aba"\nOutput = [3,1,2]\n```',n={question:"How do you keep a recently visited sibling out of the set of eligible ancestors? In which order can you safely add each size?",answer:"Track only the currently active original path and restore its previous letter entry on exit. Every new parent is an original ancestor, so a child can pass its final count upward when it exits."},t=[{title:"Count subtrees after simultaneous moves",intuition:"Choose the new parent on entry while the path still describes the original ancestors. Count completed descendants on exit. A node that jumps over its old parent sends its count directly to the chosen ancestor.",approach:"Build original child lists. Traverse using explicit enter and exit events, tracking the nearest active node for each letter. On entry, save the previous match, choose the parent, and install the current node. On exit, restore that match and add the completed size to the chosen parent.",hints:["Why could reading a partially changed parent array give the wrong ancestor?","On leaving a node, who used to be the nearest ancestor with its letter?","Every new parent was already on the old path. Which event happens first, the child's exit or that parent's exit?"],explanation:"The active letter map contains only ancestors on the current original path. Restoring on exit keeps sibling paths independent. Every final descendant is also an original descendant, so its contribution arrives before its final parent exits. Adding once per new parent edge counts all final nodes exactly once per containing subtree.",code:`function solve(parent, s) {
    const n = parent.length;
    const children = Array.from({length: n}, () => []);
    for (let node = 1; node < n; node++) children[parent[node]].push(node);
    const last = new Map();
    const sizes = Array(n).fill(1);
    const stack = [[0, false, -1]];
    while (stack.length) {
        const [node, exiting, previous] = stack.pop();
        const letter = s[node];
        if (exiting) {
            if (previous === -1) last.delete(letter);
            else last.set(letter, previous);
            const destination = previous === -1 ? parent[node] : previous;
            if (destination !== -1) sizes[destination] += sizes[node];
        } else {
            const old = last.get(letter) ?? -1;
            last.set(letter, node);
            stack.push([node, true, old]);
            for (const child of children[node]) stack.push([child, false, -1]);
        }
    }
    return sizes;
}`,pythonCode:`def solve(parent, s):
    children = [[] for _ in parent]
    for node in range(1, len(parent)):
        children[parent[node]].append(node)
    last = {}
    sizes = [1] * len(parent)
    stack = [(0, False, -1)]
    while stack:
        node, exiting, previous = stack.pop()
        letter = s[node]
        if exiting:
            if previous == -1:
                del last[letter]
            else:
                last[letter] = previous
            destination = parent[node] if previous == -1 else previous
            if destination != -1:
                sizes[destination] += sizes[node]
        else:
            old = last.get(letter, -1)
            last[letter] = node
            stack.append((node, True, old))
            for child in children[node]:
                stack.append((child, False, -1))
    return sizes`,englishPseudocode:{javascript:`FUNCTION count subtrees after simultaneous moves
    Build the original child lists and start every subtree size at one
    Push a root entry event
    While an event remains
        On entry save the old letter owner, install this node, then schedule its exit and child entries
        On exit restore the old owner and add this size to that owner or to the original parent
    Return the sizes`,python:`FUNCTION count subtrees after simultaneous moves
    Build the original child lists and start every subtree size at one
    Push a root entry event
    While an event remains
        On entry save the old letter owner, install this node, then schedule its exit and child entries
        On exit restore the old owner and add this size to that owner or to the original parent
    Return the sizes`},walkthrough:`1. With parents [−1, 0, 1, 1] and letters abaa, both leaves originally descend from node 1, labeled b. Their closest a ancestor is root 0.
2. Each leaf adds its size 1 directly to root 0. Node 1 keeps only itself and later adds 1 to root 0.
3. Including the root's own initial 1 gives [4, 1, 1, 1].`,pythonWalkthrough:`1. With parents [−1, 0, 1, 1] and letters abaa, both leaves originally descend from node 1, labeled b. Their closest a ancestor is root 0.
2. Each leaf adds its size 1 directly to root 0. Node 1 keeps only itself and later adds 1 to root 0.
3. Including the root's own initial 1 gives [4, 1, 1, 1].`,timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"number of nodes"},example:`parent = [-1,0,1,1]
s = "abaa"
Output = [4,1,1,1]`}],s=[{args:[[-1,0,1,1],"abaa"],want:[4,1,1,1]},{args:[[-1,2,0],"aba"],want:[3,1,2]},{args:[[-1],"z"],want:[1]},{args:[[-1,0,0,1,2],"abbcc"],want:[5,2,2,1,1]},{args:[[-1,0,1,2],"abab"],want:[4,2,1,1]}],a={descriptionMarkdown:e,designCheck:n,solutions:t,cases:s};export{s as cases,a as default,e as descriptionMarkdown,n as designCheck,t as solutions};
