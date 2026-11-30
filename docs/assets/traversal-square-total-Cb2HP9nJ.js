const e=`A value x passed a position test. Add its square to score and return the new score.

**Examples**

\`\`\`text
score = 5
x = 3
Output = 14
\`\`\`

\`\`\`text
score = 0
x = -2
Output = 4
\`\`\``,t=[{title:"Add a square to a running score",intuition:"A position decides whether a value qualifies. The value itself determines how much to add.",approach:"Multiply the accepted value by itself and add the result to the running score.",hints:["Do you square the value or its position?"],code:`function solve(score, x) {
    return score + x * x;
}`,pythonCode:`def solve(score, x):
    return score + x * x`,englishPseudocode:{javascript:`FUNCTION add a square to a running score
    Square the qualifying value
    Add that contribution to the score and return the total`,python:`FUNCTION add a square to a running score
    Square the qualifying value
    Add that contribution to the score and return the total`},explanation:"Squaring uses the value even when the selection rule used its position. The score already earned remains part of the new total.",walkthrough:"A score of 5 and value 3 give a contribution of 9. The new score is 14.",pythonWalkthrough:"A score of 5 and value 3 give a contribution of 9. The new score is 14.",example:`score = 5
x = 3
Output = 14`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[5,3],want:14},{args:[0,-2],want:4}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
