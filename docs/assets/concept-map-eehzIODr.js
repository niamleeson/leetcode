const e=`Return a fresh list containing the passing scores in order, each increased by one. Use the inclusive minimum on the original scores.

**Examples**

\`\`\`text
scores = [3, 5, 4]
minimum = 4
Output = [6, 5]
\`\`\`

\`\`\`text
scores = []
minimum = 0
Output = []
\`\`\``,n=[{title:"Award one point to each passing score",intuition:"Filtering chooses which records survive. Mapping changes the surviving values.",approach:"Filter passing scores first, then award one extra point to each survivor.",hints:["Should a score one below the passing mark receive the extra point before the decision?"],code:`function solve(scores, minimum) {
    return scores.filter(score => score >= minimum).map(score => score + 1);
}`,pythonCode:`def solve(scores, minimum):
    return [score + 1 for score in scores if score >= minimum]`,englishPseudocode:{javascript:`FUNCTION award one point to each passing score
    Keep the scores that already meet the mark
    Add one point to each kept score
    Return the new scores in their original order`,python:`FUNCTION award one point to each passing score
    Keep the scores that already meet the mark
    Add one point to each kept score
    Return the new scores in their original order`},walkthrough:`For [3, 5, 4] and mark 4, skip 3, keep 5, keep 4.
The extra points change those survivors to 6 and 5.
Return [6, 5].`,pythonWalkthrough:`For [3, 5, 4] and mark 4, skip 3, keep 5, keep 4.
The extra points change those survivors to 6 and 5.
Return [6, 5].`,explanation:"The order of these decisions matters because adding the point first could make a failing score appear to pass.",timeComplexity:"O(N)",spaceComplexity:"O(K)",variables:{N:"number of scores",K:"number of kept scores, including the result"},example:`scores = [3, 5, 4]
minimum = 4
Output = [6, 5]`}],s=[{args:[[3,5,4],4],want:[6,5]},{args:[[],0],want:[]},{args:[[3],4],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,o as default,e as descriptionMarkdown,n as solutions};
