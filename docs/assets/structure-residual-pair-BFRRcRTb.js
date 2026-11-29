const e=`For one directed pipe, forward is the room for more flow and reverse is the amount of existing flow you may undo. Push extra units forward, where zero ≤ extra ≤ forward. Return the two new residual capacities in their original order.

**Examples**

\`\`\`text
forward = 5
reverse = 2
extra = 3
Output = [2, 5]
\`\`\`

\`\`\`text
forward = 3
reverse = 1
extra = 3
Output = [0, 4]
\`\`\``,r=[{title:"Update a forward and reverse flow edge",intuition:"Sending water claims forward room and creates exactly as much room to undo that decision.",hints:["What can be undone after those three additional units have been sent?"],approach:"Transfer the sent amount from the forward capacity to the reverse capacity.",explanation:"The reverse edge records a reversible choice. This lets a later route improve an earlier allocation.",code:`function solve(forward, reverse, extra) {
    return [forward - extra, reverse + extra];
}`,pythonCode:`def solve(forward, reverse, extra):
    return [forward - extra, reverse + extra]`,englishPseudocode:{javascript:`FUNCTION update a forward and reverse flow edge
    Reduce the forward room by the amount being sent.
    Increase the amount that could later be undone by the same amount.
    Return the two updated capacities in forward, reverse order.`,python:`FUNCTION update a forward and reverse flow edge
    Reduce the forward room by the amount being sent.
    Increase the amount that could later be undone by the same amount.
    Return the two updated capacities in forward, reverse order.`},walkthrough:`Forward room starts at 5 and reverse room at 2.
Send 3 forward. There is room for 2 more.
The previous 2 and the new 3 could now be undone. Return [2, 5].`,pythonWalkthrough:`Forward room starts at 5 and reverse room at 2.
Send 3 forward. There is room for 2 more.
The previous 2 and the new 3 could now be undone. Return [2, 5].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`forward = 5
reverse = 2
extra = 3
Output = [2, 5]`}],t=[{args:[5,2,3],want:[2,5]},{args:[3,1,3],want:[0,4]},{args:[0,4,0],want:[0,4]}],a={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,a as default,e as descriptionMarkdown,r as solutions};
