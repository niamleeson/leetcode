const t=`Given a word and a list of permitted nonempty words, return the permitted prefixes in dictionary order. Each prefix can become the first word of a sentence.

**Examples**

\`\`\`text
word = "catsand"
dictionary = ["cat", "cats", "sand"]
Output = ["cat", "cats"]
\`\`\`

\`\`\`text
word = "dog"
dictionary = ["go", "dogs"]
Output = []
\`\`\``,e=[{title:"Allow dictionary pieces instead",intuition:"A valid sentence begins with a dictionary word matching the current starting position.",approach:"Check each dictionary entry against the start of the remaining text.",hints:["A word occurring in the middle cannot be the first piece."],code:`function solve(word, dictionary) {
    return dictionary.filter(piece => word.startsWith(piece));
}`,pythonCode:`def solve(word, dictionary):
    return [piece for piece in dictionary if word.startswith(piece)]`,englishPseudocode:{javascript:`FUNCTION allow dictionary pieces instead
    For each permitted word:
        Keep it if the remaining text begins with that whole word
    Return the candidates in the given order`,python:`FUNCTION allow dictionary pieces instead
    For each permitted word:
        Keep it if the remaining text begins with that whole word
    Return the candidates in the given order`},walkthrough:`Text "catsand", dictionary ["cat","cats","sand"].
Both cat and cats match the beginning.
Sand does not.
Return ["cat","cats"].`,pythonWalkthrough:`Text "catsand", dictionary ["cat","cats","sand"].
Both cat and cats match the beginning.
Sand does not.
Return ["cat","cats"].`,explanation:"Choosing different first pieces leaves different suffixes; later each completed sequence of pieces becomes one sentence.",timeComplexity:"O(S)",spaceComplexity:"O(D)",variables:{S:"total number of characters in the dictionary",D:"number of dictionary entries"},example:`word = "catsand"
dictionary = ["cat", "cats", "sand"]
Output = ["cat", "cats"]`}],n=[{args:["catsand",["cat","cats","sand"]],want:["cat","cats"]},{args:["dog",["go","dogs"]],want:[]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
