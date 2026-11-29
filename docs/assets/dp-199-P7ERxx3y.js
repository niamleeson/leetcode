const e=`A move earns 3 points now. The other player can finish the remaining game ahead by 2. Return the current player's guaranteed lead for that move.

opponentLead uses the opponent’s perspective and can be negative.

**Examples**

\`\`\`text
prize = 3
opponentLead = 2
Output = 1
\`\`\`

\`\`\`text
prize = 3
opponentLead = -2
Output = 5
\`\`\``,n=[{title:"Switch perspective once",intuition:"After taking a prize, the remaining lead is measured for the opponent. Reverse its sign to express the final lead for the current player.",approach:"Subtract the other player’s guaranteed future lead from your immediate points.",hints:["A positive remaining lead belongs to your opponent."],code:`function solve(prize, opponentLead) {
    return prize - opponentLead;
}`,pythonCode:`def solve(prize, opponentLead):
    return prize - opponentLead`,englishPseudocode:{javascript:`FUNCTION switch perspective once
    Take the points earned now
    Subtract the opponent’s predicted lead in the rest of the game
    Return the resulting lead from the current player’s seat`,python:`FUNCTION switch perspective once
    Take the points earned now
    Subtract the opponent’s predicted lead in the rest of the game
    Return the resulting lead from the current player’s seat`},walkthrough:`Take 3 points.
The opponent will lead by 2 over the remaining play.
The net lead for this choice is 3 − 2 = 1.
Return 1.`,pythonWalkthrough:`Take 3 points.
The opponent will lead by 2 over the remaining play.
The net lead for this choice is 3 − 2 = 1.
Return 1.`,explanation:"Their lead measures points in the opposite direction to yours.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prize = 3
opponentLead = 2
Output = 1`}],t=[{args:[3,2],want:1},{args:[3,-2],want:5}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
