const e=`pred is a valid node whose successor exists. Remove that successor from the reachable chain by changing one link. Return the modified links.

**Examples**

\`\`\`text
links = [1, 2, -1]
pred = 0
Output = [2, 2, -1]
\`\`\`

\`\`\`text
links = [1, -1]
pred = 0
Output = [-1, -1]
\`\`\``,n=[{title:"Bypass the node after a predecessor",intuition:"The traversal sees a node only when some preceding link reaches it.",approach:"Change the predecessor’s link to the removed node’s successor.",hints:["Which outgoing arrow enters the node you want to remove?"],code:`function solve(links, pred) {
    let removed = links[pred];
    links[pred] = links[removed];
    return links;
}`,pythonCode:`def solve(links, pred):
    removed = links[pred]
    links[pred] = links[removed]
    return links`,englishPseudocode:{javascript:`FUNCTION unlink a successor
    Read the node after the predecessor
    Find the node after the one being removed
    Point the predecessor directly there
    Return the link table`,python:`FUNCTION unlink a successor
    Read the node after the predecessor
    Find the node after the one being removed
    Point the predecessor directly there
    Return the link table`},walkthrough:`1. Links [1,2,-1] describe 0 → 1 → 2.
2. From predecessor 0, skip node 1 and aim at node 2.
3. Return [2,2,-1]. Node 1 is no longer reachable from 0.`,pythonWalkthrough:`1. Links [1,2,-1] describe 0 → 1 → 2.
2. From predecessor 0, skip node 1 and aim at node 2.
3. Return [2,2,-1]. Node 1 is no longer reachable from 0.`,explanation:"A dummy predecessor gives the head the same deletion case as every other node.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`links = [1, 2, -1]
pred = 0
Output = [2, 2, -1]`}],s=[{args:[[1,2,-1],0],want:[2,2,-1]},{args:[[1,-1],0],want:[-1,-1]}],o={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,o as default,e as descriptionMarkdown,n as solutions};
