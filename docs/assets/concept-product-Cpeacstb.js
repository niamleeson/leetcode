const n=`Each lunch contains one drink and one snack. Given how many different drinks and snacks are available, return the number of different lunches. Counts are nonnegative and at most 1,000.

**Examples**

\`\`\`text
drinks = 2
snacks = 3
Output = 6
\`\`\`

\`\`\`text
drinks = 0
snacks = 4
Output = 0
\`\`\``,e=[{title:"Count lunch combinations",intuition:"Each drink can be paired with every snack. Choices from different drinks never give the same lunch.",approach:"For each drink allow the same number of snack choices. Multiply the two choice counts.",hints:["How many lunches contain only the first kind of drink?"],code:`function solve(drinks, snacks) {
    return drinks * snacks;
}`,pythonCode:`def solve(drinks, snacks):
    return drinks * snacks`,englishPseudocode:{javascript:`FUNCTION count lunch combinations
    Count the snack choices for one drink
    Repeat that many choices for each drink and return the total`,python:`FUNCTION count lunch combinations
    Count the snack choices for one drink
    Repeat that many choices for each drink and return the total`},walkthrough:`With two drinks and three snacks, the first drink makes three lunches.
The other drink makes three more.
Return 6.`,pythonWalkthrough:`With two drinks and three snacks, the first drink makes three lunches.
The other drink makes three more.
Return 6.`,explanation:"If either category is empty, no complete lunch exists.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`drinks = 2
snacks = 3
Output = 6`}],t=[{args:[2,3],want:6},{args:[0,4],want:0},{args:[1,1],want:1}],s={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,s as default,n as descriptionMarkdown,e as solutions};
