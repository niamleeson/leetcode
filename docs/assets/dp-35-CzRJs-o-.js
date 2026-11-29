const e=`A house holds 4. The best later total is 5 if you skip it and 4 if you resume two houses ahead. Combine the supplied answers to get 8.

**Examples**

\`\`\`text
value = 4
if_skipped = 5
after_neighbor = 4
Output = 8
\`\`\`

\`\`\`text
value = 2
if_skipped = 9
after_neighbor = 1
Output = 9
\`\`\``,t=[{title:"Solve one take-or-skip decision",intuition:"Skipping leaves the next house available. Taking requires jumping past that neighbor, so add only the supplied best from two houses ahead.",approach:"Add the present value to the two-ahead answer and compare with the one-ahead answer.",hints:["If you take this house, which future total is still compatible?"],code:`function solve(value, ifSkipped, afterNeighbor) {
    const take = value + afterNeighbor;
    return Math.max(ifSkipped, take);
}`,pythonCode:`def solve(value, if_skipped, after_neighbor):
    take = value + after_neighbor
    return max(if_skipped, take)`,englishPseudocode:{javascript:`FUNCTION solve one take-or-skip decision
    For taking, add this house’s value to the best beyond its neighbor
    Compare that total with the supplied best for skipping
    Return the larger total`,python:`FUNCTION solve one take-or-skip decision
    For taking, add this house’s value to the best beyond its neighbor
    Compare that total with the supplied best for skipping
    Return the larger total`},walkthrough:`Skipping the house gives 5.
Taking its 4 allows another 4 beyond its neighbor: total 8.
Return 8.`,pythonWalkthrough:`Skipping the house gives 5.
Taking its 4 allows another 4 beyond its neighbor: total 8.
Return 8.`,explanation:"Both candidates cover legal possibilities from the same starting house.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 4
if_skipped = 5
after_neighbor = 4
Output = 8`}],n=[{args:[4,5,4],want:8},{args:[2,9,1],want:9}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
