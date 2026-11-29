const e=`All stones weigh total together. One chosen subset weighs part. Return the absolute difference between the two pile weights.

**Examples**

\`\`\`text
total = 11
part = 5
Output = 1
\`\`\`

\`\`\`text
total = 8
part = 4
Output = 0
\`\`\``,t=[{title:"Calculate the difference between two piles",intuition:"Choosing the first pile also determines every stone in the other pile.",approach:"Find the weight left for the second pile. Return the absolute gap between the two weights.",hints:["A reachable subset weight near half makes the piles nearly equal."],code:`function solve(total, part) {
    const other = total - part;
    return Math.abs(part - other);
}`,pythonCode:`def solve(total, part):
    other = total - part
    return abs(part - other)`,englishPseudocode:{javascript:`FUNCTION Calculate the difference between two piles
    Find the weight left for the second pile.
    Return the absolute gap between the two weights.`,python:`FUNCTION Calculate the difference between two piles
    Find the weight left for the second pile.
    Return the absolute gap between the two weights.`},walkthrough:`With total 11 and a chosen pile of 5, the other weighs 6.
Their weight gap is 1.`,pythonWalkthrough:`With total 11 and a chosen pile of 5, the other weighs 6.
Their weight gap is 1.`,explanation:"The remaining stone weight is minimized by partitioning the original weights into two sums as close as possible.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 11
part = 5
Output = 1`}],n=[{args:[11,5],want:1},{args:[8,4],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
