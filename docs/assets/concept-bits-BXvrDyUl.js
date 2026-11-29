const t="Return how many of the eight switches in mask are on. The mask is an integer from 0 to 255.\n\n**Examples**\n\n```text\nmask = 10\nOutput = 2\n```\n\n```text\nmask = 0\nOutput = 0\n```",n=[{title:"Count lit switches",intuition:"Each switch contributes either one or zero to the total.",approach:"Read each of the eight positions and add its contribution to the count.",hints:["Can you reuse the same check at each of the eight positions?"],code:`function solve(mask) {
    let lit = 0;
    for (let bit = 0; bit < 8; bit++) {
        lit += (mask >> bit) & 1;
    }
    return lit;
}`,pythonCode:`def solve(mask):
    lit = 0
    for bit in range(8):
        lit += (mask >> bit) & 1
    return lit`,englishPseudocode:{javascript:`FUNCTION count lit switches
    Start with no lit switches counted
    For each of the eight positions:
        Read that switch and add one if it is on
    Return the number counted`,python:`FUNCTION count lit switches
    Start with no lit switches counted
    For each of the eight positions:
        Read that switch and add one if it is on
    Return the number counted`},walkthrough:`For mask 10 the switches from right to left are 0, 1, 0, 1, 0, 0, 0, 0.
The running totals are 0, 1, 1, 2, 2, 2, 2, 2.
Return 2.`,pythonWalkthrough:`For mask 10 the switches from right to left are 0, 1, 0, 1, 0, 0, 0, 0.
The running totals are 0, 1, 1, 2, 2, 2, 2, 2.
Return 2.`,explanation:"Each lit switch contributes one exactly once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`mask = 10
Output = 2`}],e=[{args:[10],want:2},{args:[0],want:0},{args:[255],want:8}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
