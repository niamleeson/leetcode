const t=`A boat seats at most two people. Given the two positive weights and the boat’s limit, return whether the two riders fit together.

**Examples**

\`\`\`text
light = 2
heavy = 4
limit = 6
Output = true
\`\`\`

\`\`\`text
light = 3
heavy = 5
limit = 7
Output = false
\`\`\``,e=[{title:"Can these two riders share a boat?",intuition:"Seats and weight are separate constraints. With exactly two people the weight limit is the only remaining test.",approach:"Combine the two weights. Return whether the combined weight fits the boat.",hints:["What happens when their total equals the limit?"],code:`function solve(light, heavy, limit) {
    return light + heavy <= limit;
}`,pythonCode:`def solve(light, heavy, limit):
    return light + heavy <= limit`,englishPseudocode:{javascript:`FUNCTION Can these two riders share a boat? with light, heavy, limit
    Combine the two weights.
    Return whether the combined weight fits the boat.`,python:`FUNCTION Can these two riders share a boat? with light, heavy, limit
    Combine the two weights.
    Return whether the combined weight fits the boat.`},walkthrough:`1. Together the riders weigh 2 + 4 = 6.
2. The boat permits 6, so return true.`,pythonWalkthrough:`1. Together the riders weigh 2 + 4 = 6.
2. The boat permits 6, so return true.`,explanation:"Testing the lightest rider with the heaviest tells you whether the heaviest can share a boat at all.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`light = 2
heavy = 4
limit = 6
Output = true`}],i=[{args:[2,4,6],want:!0},{args:[3,5,7],want:!1}],h={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,h as default,t as descriptionMarkdown,e as solutions};
