const e=`Write solve(fertile, supports). fertile is 1 for planted and 0 for barren. supports contains the tallest upright pyramid heights rooted immediately below-left, below, and below-right. A single planted cell has height 1. Outside the grid a height is 0. Return [height, count] for this apex, where count includes every pyramid of height at least 2 here.

**Examples**

\`\`\`text
fertile = 1
supports = [2, 3, 4]
Output = [3, 2]
\`\`\`

All three supporting heights reach 2. Adding the apex gives height 3, which contains pyramids of heights 2 and 3.

\`\`\`text
fertile = 1
supports = [2, 0, 2]
Output = [1, 0]
\`\`\`

The missing center leaves a hole in the next row, so only the apex cell survives.`,t={question:"Which of three supports limits how much height you can add? How many different valid heights share one apex?",answer:"The shortest support limits the common depth. A planted apex adds one. For maximum height h, the valid heights are 2 through h, which contribute max(0, h − 1)."},h=[{title:"Count the pyramids at a single apex",intuition:"A pyramid must be filled all the way across every row. The three overlapping supporting triangles cover its next layers, and even a hole in the center invalidates that layer.",approach:"Return zero height and zero count for a barren apex. For a planted apex, take the smallest of the three supporting heights, add one, and count the heights from 2 upward.",hints:["Can two tall diagonals cover a barren cell directly below the apex?","List all counted heights for an apex of height 4."],explanation:"To reach height h, the planted apex needs each of the three touching supports to reach h − 1. Their union then fills every required position. Height 1 helps the next row grow but contributes zero counted pyramids itself.",code:`function solve(fertile, supports) {
    if (fertile === 0) return [0, 0];
    const height = 1 + Math.min(supports[0], supports[1], supports[2]);
    return [height, height - 1];
}`,pythonCode:`def solve(fertile, supports):
    if fertile == 0:
        return [0, 0]
    height = 1 + min(supports)
    return [height, height - 1]`,englishPseudocode:{javascript:`FUNCTION measure one fertile apex
    RETURN two zeros if the apex is barren
    Add one to the shortest support to get the height
    RETURN the height and the number of heights from two through that height`,python:`FUNCTION measure one fertile apex
    RETURN two zeros if the apex is barren
    Add one to the shortest support to get the height
    RETURN the height and the number of heights from two through that height`},walkthrough:"With fertile = 1 and supports [2, 3, 4], the minimum is 2. height becomes 3. Return [3, 2] for the height and its two counted pyramids.",pythonWalkthrough:"The apex is planted, so the early return is skipped. min([2, 3, 4]) gives 2. The return expression yields [3, 2].",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`fertile = 1
supports = [2, 3, 4]
Output = [3, 2]`}],n=[{args:[1,[2,3,4]],want:[3,2]},{args:[1,[2,0,2]],want:[1,0]},{args:[0,[4,4,4]],want:[0,0]},{args:[1,[0,0,0]],want:[1,0]},{args:[1,[1,1,1]],want:[2,1]}],i={descriptionMarkdown:e,designCheck:t,solutions:h,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as designCheck,h as solutions};
