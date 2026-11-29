const e="You encounter original vertex labels in the supplied order. Give each previously unseen label the next copy ID starting at zero. Return the copy ID for every encounter.\n\n**Examples**\n\n```text\nvisits = [7, 4, 7, 4]\nOutput = [0, 1, 0, 1]\n```\n\n```text\nvisits = []\nOutput = []\n```",n=[{title:"Reuse one copy per original",intuition:"A repeated encounter must lead to the same copy. An original-to-copy map preserves that identity.",approach:"Allocate a new ID only on first contact and look it up on every contact.",hints:["Which lookup prevents a back edge from creating a second copy?"],code:`function solve(visits) {
    const copies = new Map();
    const result = [];
    for (const label of visits) {
        if (!copies.has(label)) copies.set(label, copies.size);
        result.push(copies.get(label));
    }
    return result;
}`,pythonCode:`def solve(visits):
    copies = {}
    result = []
    for label in visits:
        if label not in copies:
            copies[label] = len(copies)
        result.append(copies[label])
    return result`,englishPseudocode:{javascript:`FUNCTION reuse one copy per original
    Begin with an empty copy map and output list
    For every encountered original:
        On its first visit assign the next available ID
        Record its existing or newly assigned ID
    Return the IDs in visit order`,python:`FUNCTION reuse one copy per original
    Begin with an empty copy map and output list
    For every encountered original:
        On its first visit assign the next available ID
        Record its existing or newly assigned ID
    Return the IDs in visit order`},walkthrough:`Visits [7,4,7,4].
Assign 7 to copy 0 and 4 to copy 1.
Reuse both on the return visits.
Return [0,1,0,1].`,pythonWalkthrough:`Visits [7,4,7,4].
Assign 7 to copy 0 and 4 to copy 1.
Reuse both on the return visits.
Return [0,1,0,1].`,explanation:"In Clone Graph, store the actual new node in this map before exploring its neighbors. A cycle can then refer back to an existing copy.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of encounters"},example:`visits = [7, 4, 7, 4]
Output = [0, 1, 0, 1]`}],t=[{args:[[7,4,7,4]],want:[0,1,0,1]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
