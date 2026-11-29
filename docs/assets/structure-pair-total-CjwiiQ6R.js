const t=`Two neighboring shelf sections store their total book counts. Return the total for the parent section that covers both. The child sections do not overlap.

**Examples**

\`\`\`text
left = 3
right = 5
Output = 8
\`\`\`

\`\`\`text
left = 0
right = 7
Output = 7
\`\`\``,e=[{title:"Merge two neighboring shelf totals",intuition:"Every book in the larger section belongs to exactly one child.",hints:["Can adding the two counts count a book twice here?"],approach:"Add the two supplied section sums.",explanation:"A sum segment tree uses the same merge at every internal node.",code:`function solve(left, right) {
    return left + right;
}`,pythonCode:`def solve(left, right):
    return left + right`,englishPseudocode:{javascript:`FUNCTION merge two neighboring shelf totals
    Combine the book counts of both child sections and return the parent total.`,python:`FUNCTION merge two neighboring shelf totals
    Combine the book counts of both child sections and return the parent total.`},walkthrough:`The left section holds 3 books.
The right section holds 5 more.
Their parent covers all 8 books.`,pythonWalkthrough:`The left section holds 3 books.
The right section holds 5 more.
Their parent covers all 8 books.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 3
right = 5
Output = 8`}],o=[{args:[3,5],want:8},{args:[0,7],want:7},{args:[0,0],want:0}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
