const e=`A vertex has known distance known (-1 for unseen) and a list of shortest parents. A previously unprocessed edge from parent offers a distance of offered. Return its updated distance and shortest-parent list.

**Examples**

~~~text
known = 3
parents = ["dog"]
offered = 3
parent = "log"
Output = [3, ["dog", "log"]]
~~~

~~~text
known = 3
parents = ["dog"]
offered = 4
parent = "dot"
Output = [3, ["dog"]]
~~~`,t=[{args:[3,["dog"],3,"log"],want:[3,["dog","log"]]},{args:[3,["dog"],4,"dot"],want:[3,["dog"]]},{args:[-1,[],1,"hit"],want:[1,["hit"]]}],n=[{title:"Keep predecessors from the shortest layer",intuition:"One shortest route can have several equally short predecessors. Longer arrivals cannot belong to a shortest path.",approach:`If this is a first or shorter route, replace the distance and parents
If the distance ties, append the new parent
For a longer route retain both old results`,hints:["What should a tie do to the previous parents?"],code:`function solve(known, parents, offered, parent) {
    if (known === -1 || offered < known) return [offered, [parent]];
    if (offered === known) return [known, [...parents, parent]];
    return [known, parents];
}`,pythonCode:`def solve(known, parents, offered, parent):
    if known == -1 or offered < known:
        return [offered, [parent]]
    if offered == known:
        return [known, parents + [parent]]
    return [known, parents]`,englishPseudocode:{javascript:`FUNCTION keep predecessors from the shortest layer
    If this is a first or shorter route, replace the distance and parents
    If the distance ties, append the new parent
    For a longer route retain both old results`,python:`FUNCTION keep predecessors from the shortest layer
    If this is a first or shorter route, replace the distance and parents
    If the distance ties, append the new parent
    For a longer route retain both old results`},walkthrough:"A route through dog already reaches the word in three moves. A route through log also takes three, so retain dog and append log. The shortest distance stays three.",pythonWalkthrough:"A route through dog already reaches the word in three moves. A route through log also takes three, so retain dog and append log. The shortest distance stays three.",explanation:"One shortest route can have several equally short predecessors. Longer arrivals cannot belong to a shortest path. A route through dog already reaches the word in three moves. A route through log also takes three, so retain dog and append log. The shortest distance stays three.",example:`known = 3
parents = ["dog"]
offered = 3
parent = "log"
Output = [3, ["dog", "log"]]`,timeComplexity:"O(P)",spaceComplexity:"O(P) including output",variables:{P:"number of shortest parents already recorded"}}],r={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
