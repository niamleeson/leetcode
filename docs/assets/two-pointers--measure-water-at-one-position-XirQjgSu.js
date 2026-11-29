const e=`For one position, you know its ground height and the greatest wall height on each side including that position. Return its trapped water depth.

**Examples**

\`\`\`text
ground = 1
left_high = 4
right_high = 3
Output = 2
\`\`\`

\`\`\`text
ground = 3
left_high = 3
right_high = 5
Output = 0
\`\`\``,t=[{title:"Measure water at one position",intuition:"A water column needs support on both sides. Its surface is as high as the lower of the two bounding maxima.",approach:"Find the lower of the best left and right walls. Return the water depth.",hints:["Which boundary would water flow over first?"],code:`function solve(ground, leftHigh, rightHigh) {
    const level = Math.min(leftHigh, rightHigh);
    return level - ground;
}`,pythonCode:`def solve(ground, left_high, right_high):
    level = min(left_high, right_high)
    return level - ground`,englishPseudocode:{javascript:`FUNCTION measure water at one position
    Find the lower of the best left and right walls
    Remove the solid height occupied by the ground
    Return the water depth`,python:`FUNCTION measure water at one position
    Find the lower of the best left and right walls
    Remove the solid height occupied by the ground
    Return the water depth`},walkthrough:`The greatest left wall is 4 and the greatest right wall is 3.
Water can reach level 3. The ground occupies 1 unit.
Return depth 2.`,pythonWalkthrough:`The greatest left wall is 4 and the greatest right wall is 3.
Water can reach level 3. The ground occupies 1 unit.
Return depth 2.`,explanation:"A full elevation map can be measured by adding this depth at each position.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`ground = 1
left_high = 4
right_high = 3
Output = 2`}],n=[{args:[1,4,3],want:2},{args:[3,3,5],want:0}],h={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,h as default,e as descriptionMarkdown,t as solutions};
