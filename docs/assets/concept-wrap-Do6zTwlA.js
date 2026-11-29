const t=`Positions on a dial run from zero through size minus one. Starting at start, move steps places clockwise. Return the final position. The dial is nonempty and steps is nonnegative.

**Examples**

\`\`\`text
start = 4
steps = 3
size = 5
Output = 2
\`\`\`

\`\`\`text
start = 0
steps = 10
size = 5
Output = 0
\`\`\``,e=[{title:"Move forward on a numbered dial",intuition:"A complete turn brings you back to the same place.",approach:"Combine the starting position and the step count, then remove complete turns.",hints:["How many steps make a whole turn?"],code:`function solve(start, steps, size) {
    return (start + steps) % size;
}`,pythonCode:`def solve(start, steps, size):
    return (start + steps) % size`,englishPseudocode:{javascript:`FUNCTION move forward on a numbered dial
    Advance from the starting position by all the steps
    Discard complete turns and return the position that remains`,python:`FUNCTION move forward on a numbered dial
    Advance from the starting position by all the steps
    Discard complete turns and return the position that remains`},walkthrough:`On a five-position dial, start at 4.
One step wraps to 0, then two more steps reach 2.
Return 2.`,pythonWalkthrough:`On a five-position dial, start at 4.
One step wraps to 0, then two more steps reach 2.
Return 2.`,explanation:"The remainder falls within the dial’s positions and reaches the same place as walking each step.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 4
steps = 3
size = 5
Output = 2`}],n=[{args:[4,3,5],want:2},{args:[0,10,5],want:0},{args:[0,3,1],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
