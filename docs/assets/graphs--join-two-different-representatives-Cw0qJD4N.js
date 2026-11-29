const e=`A parent array describes a forest. You are given the roots a and b of two vertices. If they differ, attach root a to root b. Return whether this action joined two previously different groups.

**Examples**

\`\`\`text
parent = [0, 0, 2]
a = 0
b = 2
Output = true
\`\`\`

\`\`\`text
parent = [0, 0]
a = 0
b = 0
Output = false
\`\`\``,t=[{title:"Join two different representatives",intuition:"A pointer from one root to the other merges two groups in one step. Equal representatives mean the connection was already present.",approach:"Compare the supplied roots, then link the first root beneath the second only when they differ.",hints:["Changing the parent of a non-root could detach only part of a group."],code:`function solve(parent, a, b) {
    if (a === b) {
        return false;
    }
    parent[a] = b;
    return true;
}`,pythonCode:`def solve(parent, a, b):
    if a == b:
        return False
    parent[a] = b
    return True`,englishPseudocode:{javascript:`FUNCTION join two different representatives
    If both vertices have the same root, return false
    Otherwise make the first root point to the second
    Return true to report one group merger`,python:`FUNCTION join two different representatives
    If both vertices have the same root, return false
    Otherwise make the first root point to the second
    Return true to report one group merger`},walkthrough:`The parent array [0,0,2] represents groups {0,1} and {2}. The supplied roots are 0 and 2.
They differ. Change the parent of 0 to 2, so vertex 1 now reaches root 2 through 0.
Return true.`,pythonWalkthrough:`The parent array [0,0,2] represents groups {0,1} and {2}. The supplied roots are 0 and 2.
They differ. Change the parent of 0 to 2, so vertex 1 now reaches root 2 through 0.
Return true.`,explanation:"Each successful union reduces the number of components by one. A repeated connection leaves that count unchanged.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`parent = [0, 0, 2]
a = 0
b = 2
Output = true`}],n=[{args:[[0,0,2],0,2],want:!0},{args:[[0,0],0,0],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
