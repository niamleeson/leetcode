const e='The final two bits are neighbor followed by 1. Change that 1 into 0 while restoring the neighbor to its initial value. You may raise a single 0 to 1 or clear an adjacent pair of ones to zeros. Return the successive two-bit strings after each move in a shortest repair. Neighbor is either 0 or 1.\n\n**Examples**\n\n```text\nneighbor = 0\nOutput = ["11", "00"]\n```\n\n```text\nneighbor = 1\nOutput = ["00", "10"]\n```',t=[{title:"Repair the last bit and restore its neighbor",intuition:"A one can be cleared only as part of a pair, so the neighbor must be prepared or restored.",approach:"If the neighbor is zero, raise it to one and then clear the pair. Otherwise clear the pair first and raise the neighbor again. Return the two intermediate states.",hints:["A one can be cleared only as part of a pair, so the neighbor must be prepared or restored."],code:`function solve(neighbor) {
    if (neighbor === 0) return ["11", "00"];
    return ["00", "10"];
}`,pythonCode:`def solve(neighbor):
    if neighbor == 0:
        return ["11", "00"]
    return ["00", "10"]`,englishPseudocode:{javascript:`FUNCTION Repair the last bit and restore its neighbor
    If the neighbor is zero, raise it to one and then clear the pair.
    Otherwise clear the pair first and raise the neighbor again.
    Return the two intermediate states.`,python:`FUNCTION Repair the last bit and restore its neighbor
    If the neighbor is zero, raise it to one and then clear the pair.
    Otherwise clear the pair first and raise the neighbor again.
    Return the two intermediate states.`},walkthrough:`1. The initial pair is 01. Raise the first bit, giving 11.
2. Clear the pair, giving 00. The last bit is cleared and the first has its starting value.`,pythonWalkthrough:`1. The initial pair is 01. Raise the first bit, giving 11.
2. Clear the pair, giving 00. The last bit is cleared and the first has its starting value.`,explanation:"With neighbor zero, raising it enables the required clear. With neighbor one, clearing it creates a need to restore it. Neither situation reaches the goal in one move.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`neighbor = 0
Output = ["11", "00"]`}],i=[{args:[0],want:["11","00"]},{args:[1],want:["00","10"]}],r={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,r as default,e as descriptionMarkdown,t as solutions};
