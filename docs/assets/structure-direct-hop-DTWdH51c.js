const t=`The direct trip costs direct. Going through a supplied stop instead costs first plus second. All three fares are finite and nonnegative. Return the cheaper trip cost.

**Examples**

\`\`\`text
direct = 12
first = 3
second = 5
Output = 8
\`\`\`

\`\`\`text
direct = 7
first = 3
second = 5
Output = 7
\`\`\``,e=[{title:"Compare a direct route with one stopover",intuition:"A new stop helps only when both legs together beat the direct fare.",hints:["Why would comparing the two individual legs with the direct fare be insufficient?"],approach:"Combine the two legs and compare their total with the best direct option.",explanation:"This is the single-pair relaxation at the heart of all-pairs route updates.",code:`function solve(direct, first, second) {
    return Math.min(direct, first + second);
}`,pythonCode:`def solve(direct, first, second):
    return min(direct, first + second)`,englishPseudocode:{javascript:`FUNCTION compare a direct route with one stopover
    Price the route through the stop by combining its two legs.
    Return the cheaper of that price and the direct fare.`,python:`FUNCTION compare a direct route with one stopover
    Price the route through the stop by combining its two legs.
    Return the cheaper of that price and the direct fare.`},walkthrough:`The direct trip costs 12.
The two legs through the stop cost 3 and 5, together 8.
Choose the cheaper route and return 8.`,pythonWalkthrough:`The direct trip costs 12.
The two legs through the stop cost 3 and 5, together 8.
Choose the cheaper route and return 8.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`direct = 12
first = 3
second = 5
Output = 8`}],o=[{args:[12,3,5],want:8},{args:[7,3,5],want:7},{args:[0,0,1],want:0}],r={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,r as default,t as descriptionMarkdown,e as solutions};
