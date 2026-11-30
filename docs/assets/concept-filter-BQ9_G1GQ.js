const e=`Given a list of scores and an inclusive passing mark, return every passing score in original order.

**Examples**

\`\`\`text
scores = [3, 5, 2, 5]
minimum = 5
Output = [5, 5]
\`\`\`

\`\`\`text
scores = []
minimum = 3
Output = []
\`\`\``,n=[{title:"Keep the passing scores",intuition:"Each element makes the same independent keep-or-skip decision.",approach:"Visit the scores in order and keep the ones at or above the passing mark.",hints:["What decision should a score exactly equal to the mark produce?"],code:`function solve(scores, minimum) {
    const passing = [];
    for (const score of scores) {
        if (score >= minimum) passing.push(score);
    }
    return passing;
}`,pythonCode:`def solve(scores, minimum):
    passing = []
    for score in scores:
        if score >= minimum:
            passing.append(score)
    return passing`,englishPseudocode:{javascript:`FUNCTION keep the passing scores
    Check the passing condition for each score in order
    Collect each passing score and return the collection`,python:`FUNCTION keep the passing scores
    Check the passing condition for each score in order
    Collect each passing score and return the collection`},walkthrough:`For scores [3, 5, 2, 5] with a mark of 5, skip 3 and keep 5.
Skip 2 and keep the final 5.
Return [5, 5].`,pythonWalkthrough:`For scores [3, 5, 2, 5] with a mark of 5, skip 3 and keep 5.
Skip 2 and keep the final 5.
Return [5, 5].`,explanation:"The inclusive comparison keeps a score equal to the mark. Iterating forward preserves the input order.",timeComplexity:"O(N)",spaceComplexity:"O(K)",variables:{N:"number of scores",K:"number of scores returned"},example:`scores = [3, 5, 2, 5]
minimum = 5
Output = [5, 5]`},{title:"Filter with a predicate",intuition:"Each element makes the same independent keep-or-skip decision.",approach:"Give the filter operation a function that decides whether one score passes. Collect the values for which it returns true.",hints:["What decision should a score exactly equal to the mark produce?"],code:`function solve(scores, minimum) {
    return scores.filter(score => score >= minimum);
}`,pythonCode:`def solve(scores, minimum):
    def passes(score):
        return score >= minimum

    return list(filter(passes, scores))`,englishPseudocode:{javascript:`FUNCTION keep scores using a predicate
    Define a test for one score: did it reach the minimum?
    Apply the test to each score in order
    Return the scores whose test passed`,python:`FUNCTION keep scores using a predicate
    Define a test for one score: did it reach the minimum?
    Apply the test to each score in order
    Return the scores whose test passed`},walkthrough:`For scores [3, 5, 2, 5] with a mark of 5, skip 3 and keep 5.
Skip 2 and keep the final 5.
Return [5, 5].`,pythonWalkthrough:`For scores [3, 5, 2, 5] with a mark of 5, skip 3 and keep 5.
Skip 2 and keep the final 5.
Return [5, 5].`,explanation:"The inclusive comparison keeps a score equal to the mark. Iterating forward preserves the input order.",timeComplexity:"O(N)",spaceComplexity:"O(K)",variables:{N:"number of scores",K:"number of scores returned"},example:`scores = [3, 5, 2, 5]
minimum = 5
Output = [5, 5]`}],s=[{args:[[3,5,2,5],5],want:[5,5]},{args:[[],3],want:[]},{args:[[2],3],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,o as default,e as descriptionMarkdown,n as solutions};
