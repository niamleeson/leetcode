const e=`An order has a whole-dollar amount. Model a SQL WHERE condition: return whether the order meets a minimum amount. Equality qualifies.

**Examples**

\`\`\`text
amount = 8
minimum = 8
Output = true
\`\`\`

\`\`\`text
amount = 7
minimum = 8
Output = false
\`\`\``,t=[{title:"Does this order meet the minimum?",intuition:"A filter makes one yes-or-no decision per row.",approach:"Return whether the amount reaches the minimum.",hints:["Would a row exactly on the threshold be kept?"],code:`function solve(amount, minimum) {
    return amount >= minimum;
}`,pythonCode:`def solve(amount, minimum):
    return amount >= minimum;`,englishPseudocode:{javascript:`FUNCTION Does this order meet the minimum? with amount, minimum
    Return whether the amount reaches the minimum.`,python:`FUNCTION Does this order meet the minimum? with amount, minimum
    Return whether the amount reaches the minimum.`},walkthrough:`1. The amount and the minimum are both 8.
2. The threshold includes equality, so the row qualifies. Return true.`,pythonWalkthrough:`1. The amount and the minimum are both 8.
2. The threshold includes equality, so the row qualifies. Return true.`,explanation:"The corresponding SQL condition is `WHERE amount >= minimum`.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`amount = 8
minimum = 8
Output = true`}],n=[{args:[8,8],want:!0},{args:[7,8],want:!1},{args:[9,8],want:!0}],m={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,m as default,e as descriptionMarkdown,t as solutions};
