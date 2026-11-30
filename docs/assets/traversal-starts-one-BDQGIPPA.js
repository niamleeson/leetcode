const t="At a fixed right endpoint, last is the latest occurrence of a required letter, or -1 if unseen. Return the number of valid starts.\n\n**Examples**\n\n```text\nlast = 2\nOutput = 3\n```\n\n```text\nlast = -1\nOutput = 0\n```",e=[{title:"Count starts that include one required letter",intuition:"A start works exactly when it is no later than the last hit. Counting from index zero includes one more start than the index itself.",approach:"Count how many index positions there are from the beginning through the most recent required letter.",hints:["Can a start strictly after the most recent occurrence include that letter?"],code:`function solve(last) {
    return last + 1;
}`,pythonCode:`def solve(last):
    return last + 1`,englishPseudocode:{javascript:`FUNCTION count starts that include one required letter
    Count the starting positions from zero through the latest occurrence
    Return that count, which is zero for an unseen letter`,python:`FUNCTION count starts that include one required letter
    Count the starting positions from zero through the latest occurrence
    Return that count, which is zero for an unseen letter`},explanation:"When the last hit is at zero there is exactly one start. A missing hit gives zero possible starts with the same calculation.",walkthrough:"If last=2, starts 0,1,2 all include that hit. Starts farther right miss it. Return 3.",pythonWalkthrough:"If last=2, starts 0,1,2 all include that hit. Starts farther right miss it. Return 3.",example:`last = 2
Output = 3`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[2],want:3},{args:[-1],want:0},{args:[0],want:1}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
