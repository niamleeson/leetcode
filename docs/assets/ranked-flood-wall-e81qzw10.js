const e=`Water can escape over the lowest known boundary at level wall. Move from there into one unvisited neighbor of height ground. Return the water trapped in that cell and the effective boundary carried forward.

**Examples**

~~~text
wall = 5
ground = 2
Output = [3, 5]
~~~

~~~text
wall = 3
ground = 7
Output = [0, 7]
~~~`,t=[{args:[5,2],want:[3,5]},{args:[3,7],want:[0,7]},{args:[4,4],want:[0,4]}],n=[{title:"Cross the lowest wall into one cell",intuition:"Lower terrain fills to the escape level. Higher terrain becomes the new boundary itself.",approach:`Choose the higher of the ground and the current boundary as the new level
Return how far that level stands above the ground and the level itself`,hints:["Which level should the next neighbor see after crossing a low cell?"],code:`function solve(wall, ground) {
    const level = Math.max(wall, ground);
    return [level - ground, level];
}`,pythonCode:`def solve(wall, ground):
    level = max(wall, ground)
    return [level - ground, level]`,englishPseudocode:{javascript:`FUNCTION cross the lowest wall into one cell
    Choose the higher of the ground and the current boundary as the new level
    Return how far that level stands above the ground and the level itself`,python:`FUNCTION cross the lowest wall into one cell
    Choose the higher of the ground and the current boundary as the new level
    Return how far that level stands above the ground and the level itself`},walkthrough:"The lowest wall is 5 and the ground is 2. The surface stays at 5, which is 3 above ground. The frontier must carry level 5 when it moves on.",pythonWalkthrough:"The lowest wall is 5 and the ground is 2. The surface stays at 5, which is 3 above ground. The frontier must carry level 5 when it moves on.",explanation:"Lower terrain fills to the escape level. Higher terrain becomes the new boundary itself. The lowest wall is 5 and the ground is 2. The surface stays at 5, which is 3 above ground. The frontier must carry level 5 when it moves on.",example:`wall = 5
ground = 2
Output = [3, 5]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],o={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
