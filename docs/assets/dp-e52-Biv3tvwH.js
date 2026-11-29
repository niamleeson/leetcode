const n=`Land both robots on the cell worth 5. Count its reward once.

row gives the rewards on this row; a and b are valid zero-based landing columns.

**Examples**

\`\`\`text
row = [2, 5]
a = 1
b = 1
Output = 5
\`\`\`

\`\`\`text
row = [5, 5]
a = 0
b = 1
Output = 10
\`\`\``,e=[{title:"Handle a shared landing",intuition:"Whether to count twice depends on the two column positions. Two different cells can happen to have identical rewards.",approach:"Compare column indices before adding anything. Read a single cell on a shared landing and both cells otherwise.",hints:["Test the cell addresses before comparing any reward values."],code:`function solve(row, a, b) {
    if (a === b) return row[a];
    return row[a] + row[b];
}`,pythonCode:`def solve(row, a, b):
    if a == b:
        return row[a]
    return row[a] + row[b]`,englishPseudocode:{javascript:`FUNCTION handle a shared landing
    If the column positions coincide, return the single cell’s reward
    Otherwise return the sum of the two landed-on rewards`,python:`FUNCTION handle a shared landing
    If the column positions coincide, return the single cell’s reward
    Otherwise return the sum of the two landed-on rewards`},walkthrough:`Row [2,5], columns 1 and 1.
Both robots collect at column 1.
Credit its 5 only once and return 5.`,pythonWalkthrough:`Row [2,5], columns 1 and 1.
Both robots collect at column 1.
Credit its 5 only once and return 5.`,explanation:"Two equal-valued cells at different columns are both collectible. Positions supply the identity needed to separate that case from two robots sharing one cell.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = [2, 5]
a = 1
b = 1
Output = 5`}],o=[{args:[[2,5],1,1],want:5},{args:[[5,5],0,1],want:10}],t={descriptionMarkdown:n,solutions:e,cases:o};export{o as cases,t as default,n as descriptionMarkdown,e as solutions};
