const t=`Return the value in slot i of a nonempty row. The first slot is zero and i is a valid position.

**Examples**

\`\`\`text
row = [8, 3, 6]
i = 1
Output = 3
\`\`\`

\`\`\`text
row = [9]
i = 0
Output = 9
\`\`\``,o=[{title:"Read the value at a given position",intuition:"The slot number tells you where to look. The answer is the value written there.",hints:["If the first slot is zero, which slot holds 3 in [8, 3, 6]?"],approach:"Use i to read one slot of the row.",code:`function solve(row, i) {
    return row[i];
}`,pythonCode:`def solve(row, i):
    return row[i]`,englishPseudocode:{javascript:`FUNCTION read a slot
    Look at the slot named by the given position
    Return the value stored there`,python:`FUNCTION read a slot
    Look at the slot named by the given position
    Return the value stored there`},walkthrough:"For row [8, 3, 6] and i = 1, label the slots 0, 1, 2. Slot 1 contains 3. Return 3.",pythonWalkthrough:"For row [8, 3, 6] and i = 1, label the slots 0, 1, 2. Slot 1 contains 3. Return 3.",explanation:"Looking at one slot reads its value without moving or changing anything.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = [8, 3, 6]
i = 1
Output = 3`}],e=[{args:[[8,3,6],1],want:3},{args:[[9],0],want:9},{args:[[3,4,0],2],want:0}],n={descriptionMarkdown:t,solutions:o,cases:e};export{e as cases,n as default,t as descriptionMarkdown,o as solutions};
