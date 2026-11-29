const e=`With one prize worth 4, compute the final score difference from the first player's perspective and then from the second player's.

prize is the value in the only box. Return [first player’s lead, second player’s lead].

**Examples**

\`\`\`text
prize = 4
Output = [4, -4]
\`\`\`

\`\`\`text
prize = 0
Output = [0, 0]
\`\`\``,t=[{title:"Take the only prize",intuition:"The two perspectives subtract the same scores in opposite orders.",approach:"Compute the prize difference from each player’s point of view.",hints:["Whose points are being subtracted?"],code:`function solve(prize) {
    return [prize, -prize];
}`,pythonCode:`def solve(prize):
    return [prize, -prize]`,englishPseudocode:{javascript:`FUNCTION take the only prize
    Give the only prize to the first player
    Return the first player’s lead and then the second player’s lead`,python:`FUNCTION take the only prize
    Give the only prize to the first player
    Return the first player’s lead and then the second player’s lead`},walkthrough:`The first player takes 4 and the second finishes with 0.
From the first seat the lead is 4 − 0 = 4.
From the second it is 0 − 4 = −4.
Return [4,-4].`,pythonWalkthrough:`The first player takes 4 and the second finishes with 0.
From the first seat the lead is 4 − 0 = 4.
From the second it is 0 − 4 = −4.
Return [4,-4].`,explanation:"The same payout changes sign when the player whose lead you measure changes.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prize = 4
Output = [4, -4]`}],n=[{args:[4],want:[4,-4]},{args:[0],want:[0,0]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
