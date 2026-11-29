const t=`Cut a stick of length seven at position three. The cut costs the current piece length, so the total is seven.

The specified cut is a valid interior position in a stick of positive length.

**Examples**

\`\`\`text
length = 7
cut = 3
Output = 7
\`\`\`

\`\`\`text
length = 9
cut = 8
Output = 9
\`\`\``,e=[{title:"Price one stick cut",intuition:"A single interior cut is made while the entire stick is still joined. Its price is the whole length regardless of where the cut sits.",approach:"Return the length of the single piece being cut.",hints:["Which piece exists at the instant the first cut is made?"],code:`function solve(length, cut) {
    return length;
}`,pythonCode:`def solve(length, cut):
    return length`,englishPseudocode:{javascript:`FUNCTION price the only required cut on a stick
    Charge the length of the uncut stick
    Return that cost`,python:`FUNCTION price the only required cut on a stick
    Charge the length of the uncut stick
    Return that cost`},walkthrough:`1. The original stick runs from 0 to 7.
2. Position 3 lies inside that piece, so making the cut costs 7.
3. No cuts remain. Return 7.`,pythonWalkthrough:`1. The original stick runs from 0 to 7.
2. Position 3 lies inside that piece, so making the cut costs 7.
3. No cuts remain. Return 7.`,explanation:"The position controls the sizes of the pieces after the cut. With no cuts remaining, those future sizes never incur another cost.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`length = 7
cut = 3
Output = 7`}],n=[{args:[7,3],want:7},{args:[9,8],want:9}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
