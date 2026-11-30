const e=`Given a nonempty word and a single lowercase letter, return whether the word contains that letter at least once.

**Examples**

\`\`\`text
word = "apple"
letter = "p"
Output = true
\`\`\`

\`\`\`text
word = "apple"
letter = "x"
Output = false
\`\`\``,t=[{title:"Does this word contain the letter?",intuition:"A word either qualifies or does not. Finding a second copy of the letter does not change the answer.",hints:["Does apple qualify once or twice for p?"],approach:"Ask whether the letter occurs anywhere in the word.",code:`function solve(word, letter) {
    return word.includes(letter);
}`,pythonCode:`def solve(word, letter):
    return letter in word`,englishPseudocode:{javascript:`FUNCTION check one word
    Return whether any character of the word is the requested letter`,python:`FUNCTION check one word
    Return whether any character of the word is the requested letter`},walkthrough:"For apple and p, the first character a does not match. The next character p matches, so return true. A second p does not change that decision.",pythonWalkthrough:"For apple and p, the first character a does not match. The next character p matches, so return true. A second p does not change that decision.",explanation:"A text membership search can stop on the first match and may inspect the whole word when no match exists.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"number of characters in the word"},example:`word = "apple"
letter = "p"
Output = true`}],n=[{args:["apple","p"],want:!0},{args:["apple","x"],want:!1},{args:["a","a"],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
