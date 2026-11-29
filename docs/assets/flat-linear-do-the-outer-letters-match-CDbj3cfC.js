const e=`The two positions are valid inclusive endpoints in a nonempty lowercase word. Return whether their letters match.

**Examples**

\`\`\`text
word = "level"
left = 1
right = 3
Output = true
\`\`\`

\`\`\`text
word = "pear"
left = 0
right = 3
Output = false
\`\`\``,t=[{title:"Do the outer letters match?",intuition:"The next palindrome decision depends only on the two current endpoint letters.",approach:"Read the two letters at the marked ends. Return whether they are equal.",hints:["Would the middle letter affect this decision?"],code:`function solve(word, left, right) {
    return word[left] === word[right];
}`,pythonCode:`def solve(word, left, right):
    return word[left] == word[right]`,englishPseudocode:{javascript:`FUNCTION do the outer letters match?
    Read the two letters at the marked ends
    Return whether they are equal`,python:`FUNCTION do the outer letters match?
    Read the two letters at the marked ends
    Return whether they are equal`},walkthrough:`1. In "level" compare positions 1 and 3.
2. Both hold e. Return true.`,pythonWalkthrough:`1. In "level" compare positions 1 and 3.
2. Both hold e. Return true.`,explanation:"Matching endpoints can be removed from a palindrome check without changing whether the interior reads the same backward.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`word = "level"
left = 1
right = 3
Output = true`}],n=[{args:["level",1,3],want:!0},{args:["pear",0,3],want:!1},{args:["x",0,0],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
