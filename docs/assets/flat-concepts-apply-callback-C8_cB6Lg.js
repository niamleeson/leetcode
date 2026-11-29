const e=`The rule is "double" or "raise". Choose the corresponding function, then use it to change each score. Double multiplies it by two and raise adds one. Return the new list.

**Examples**

\`\`\`text
scores = [2, 5]
rule = "double"
Output = [4, 10]
\`\`\`

\`\`\`text
scores = [0, -1]
rule = "raise"
Output = [1, 0]
\`\`\``,n=[{title:"Apply one supplied score rule to every reading",intuition:"A callback supplies the action. The traversal can stay the same when the action changes.",hints:["What part changes when you switch from doubling to raising?"],approach:"Choose a function once and pass it to the collection operation.",code:`function solve(scores, rule) {
    const change = rule === "double" ? score => score * 2 : score => score + 1;
    return scores.map(change);
}`,pythonCode:`def solve(scores, rule):
    def double(score):
        return score * 2
    def raise_score(score):
        return score + 1
    change = double if rule == "double" else raise_score
    return list(map(change, scores))`,walkthrough:`The double rule selects the function that multiplies by two.
On scores [2, 5], it returns 4 and 10. Return [4, 10].`,pythonWalkthrough:`The double rule selects the function that multiplies by two.
On scores [2, 5], it returns 4 and 10. Return [4, 10].`,explanation:"The selected function receives one element per call. The result has the same order and length as the input.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of scores"},englishPseudocode:{javascript:`FUNCTION apply one supplied score rule to every reading
    Choose one score-changing function according to the rule
    Apply that function to every score in order
    Return its results`,python:`FUNCTION apply one supplied score rule to every reading
    Choose one score-changing function according to the rule
    Apply that function to every score in order
    Return its results`},example:`scores = [2, 5]
rule = "double"
Output = [4, 10]`}],o=[{args:[[2,5],"double"],want:[4,10]},{args:[[0,-1],"raise"],want:[1,0]},{args:[[],"double"],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
