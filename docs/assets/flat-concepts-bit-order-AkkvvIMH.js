const t="Return the three bits of value (0 through 7) from the most significant to the least significant, keeping leading zeros.\n\n**Examples**\n\n```text\nvalue = 2\nOutput = [0, 1, 0]\n```\n\n```text\nvalue = 0\nOutput = [0, 0, 0]\n```",e=[{title:"Read the bits of a three-bit label from left to right",intuition:"Branches near the root decide the most valuable bits first.",hints:["Which position decides whether a three-bit value is at least four?"],approach:"Extract the three positions from left to right.",code:`function solve(value) {
    const bits = [];
    for (let pos = 2; pos >= 0; pos--) bits.push((value >> pos) & 1);
    return bits;
}`,pythonCode:`def solve(value):
    return [(value >> pos) & 1 for pos in (2, 1, 0)]`,walkthrough:`For value 2 the four-unit position is 0, the two-unit position is 1, and the one-unit position is 0.
Return [0, 1, 0].`,pythonWalkthrough:`For value 2 the four-unit position is 0, the two-unit position is 1, and the one-unit position is 0.
Return [0, 1, 0].`,explanation:"Equal-width bit strings give all values a root-to-leaf path of the same length.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION read the bits of a three-bit label from left to right
    Visit the four-unit, two-unit and one-unit positions in that order
    Read each position as a single bit
    Return all three bits, including leading zeros`,python:`FUNCTION read the bits of a three-bit label from left to right
    Visit the four-unit, two-unit and one-unit positions in that order
    Read each position as a single bit
    Return all three bits, including leading zeros`},example:`value = 2
Output = [0, 1, 0]`}],i=[{args:[2],want:[0,1,0]},{args:[0],want:[0,0,0]},{args:[7],want:[1,1,1]}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
