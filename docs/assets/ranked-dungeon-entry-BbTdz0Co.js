const e=`A room changes health by change. You must leave it with at least need health and health must always stay positive. Return the smallest positive health on entry.

**Examples**

~~~text
need = 4
change = -3
Output = 7
~~~

~~~text
need = 4
change = 8
Output = 1
~~~`,n=[{args:[4,-3],want:7},{args:[4,8],want:1},{args:[1,0],want:1}],t=[{title:"Find the health needed before entering one room",intuition:"Work backward from the required health after the room. A helpful room can reduce the required entry health only as far as one.",approach:`Undo the room's health change from the amount needed afterward
Raise the answer to one if the calculation would allow arriving dead`,hints:["What health must you bring if the room takes away three?"],code:`function solve(need, change) {
    return Math.max(1, need - change);
}`,pythonCode:`def solve(need, change):
    return max(1, need - change)`,englishPseudocode:{javascript:`FUNCTION find the health needed before entering one room
    Undo the room's health change from the amount needed afterward
    Raise the answer to one if the calculation would allow arriving dead`,python:`FUNCTION find the health needed before entering one room
    Undo the room's health change from the amount needed afterward
    Raise the answer to one if the calculation would allow arriving dead`},walkthrough:"You need four after losing three. Starting with six leaves three and fails. Starting with seven leaves four and succeeds, so seven is the minimum.",pythonWalkthrough:"You need four after losing three. Starting with six leaves three and fails. Starting with seven leaves four and succeeds, so seven is the minimum.",explanation:"Work backward from the required health after the room. A helpful room can reduce the required entry health only as far as one. You need four after losing three. Starting with six leaves three and fails. Starting with seven leaves four and succeeds, so seven is the minimum.",example:`need = 4
change = -3
Output = 7`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
