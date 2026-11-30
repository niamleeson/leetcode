const e=`The first open position is i in an array of length n. A supplied draw is uniform from zero inclusive to one exclusive. Return the index to swap with i.

**Examples**

~~~text
n = 5
i = 2
draw = 0
Output = 2
~~~

~~~text
n = 5
i = 2
draw = 0.9
Output = 4
~~~`,t=[{args:[5,2,0],want:2},{args:[5,2,.9],want:4},{args:[5,4,.8],want:4}],o=[{title:"Choose a shuffle partner without bias",intuition:"A value already at the first open position must have the same chance to stay there as each later value has to move there.",approach:`Count the remaining positions
Use the draw to select a zero-based offset in that group
Move forward from the first open position by that offset`,hints:["How many positions are still open, including i itself?"],code:`function solve(n, i, draw) {
    const choices = n - i;
    return i + Math.floor(draw * choices);
}`,pythonCode:`def solve(n, i, draw):
    choices = n - i
    return i + int(draw * choices)`,englishPseudocode:{javascript:`FUNCTION choose a shuffle partner without bias
    Count the remaining positions
    Use the draw to select a zero-based offset in that group
    Move forward from the first open position by that offset`,python:`FUNCTION choose a shuffle partner without bias
    Count the remaining positions
    Use the draw to select a zero-based offset in that group
    Move forward from the first open position by that offset`},walkthrough:"For five positions with i equal to two, the open indices are two, three and four. A draw of zero selects offset zero. Return two, allowing the existing value to stay.",pythonWalkthrough:"For five positions with i equal to two, the open indices are two, three and four. A draw of zero selects offset zero. Return two, allowing the existing value to stay.",explanation:"A value already at the first open position must have the same chance to stay there as each later value has to move there. For five positions with i equal to two, the open indices are two, three and four. A draw of zero selects offset zero. Return two, allowing the existing value to stay.",example:`n = 5
i = 2
draw = 0
Output = 2`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n={descriptionMarkdown:e,cases:t,solutions:o};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
