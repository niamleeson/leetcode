const e="Given a sequence of valid six-sided die rolls, simulate the four-label sampler. Return the first roll from 1 through 4, or zero if the supplied rolls all require a retry.\n\n**Examples**\n\n```text\nrolls = [6, 5, 2, 4]\nOutput = 2\n```\n\n```text\nrolls = [6, 5]\nOutput = 0\n```",t=[{title:"Take the first accepted draw",intuition:"A rejected face starts a fresh trial. It gives no preference to a later label.",hints:["Once a face is accepted, do any of the unused supplied rolls affect the answer?"],approach:"Repeat the one-draw acceptance rule until it succeeds or the input is exhausted.",code:`function solve(rolls) {
    for (const roll of rolls) {
        if (roll <= 4) return roll;
    }
    return 0;
}`,pythonCode:`def solve(rolls):
    for roll in rolls:
        if roll <= 4:
            return roll
    return 0`,walkthrough:`For [6, 5, 2, 4], reject 6 and 5. The next roll, 2, is an accepted label.
Return 2 and leave the later 4 unused.`,pythonWalkthrough:`For [6, 5, 2, 4], reject 6 and 5. The next roll, 2, is an accepted label.
Return 2 and leave the later 4 unused.`,explanation:"Given independent rolls, rejection removes equally likely excess outcomes without biasing the next draw.",timeComplexity:"O(N + 1)",spaceComplexity:"O(1)",variables:{N:"number of supplied rolls"},englishPseudocode:{javascript:`FUNCTION take the first accepted draw
    Read the supplied rolls in order
        Return the first roll assigned to a label
    If all rolls were rejected, report that another roll is needed`,python:`FUNCTION take the first accepted draw
    Read the supplied rolls in order
        Return the first roll assigned to a label
    If all rolls were rejected, report that another roll is needed`},example:`rolls = [6, 5, 2, 4]
Output = 2`}],l=[{args:[[6,5,2,4]],want:2},{args:[[6,5]],want:0},{args:[[]],want:0}],r={descriptionMarkdown:e,solutions:t,cases:l};export{l as cases,r as default,e as descriptionMarkdown,t as solutions};
