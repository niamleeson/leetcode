const e=`Given a lowercase ASCII word and a valid index, return the word with just that character replaced by a star. The alphabet excludes the star.

**Examples**

\`\`\`text
word = "hot"
i = 1
Output = "h*t"
\`\`\`

\`\`\`text
word = "a"
i = 0
Output = "*"
\`\`\`

\`\`\`text
word = "cat"
i = 2
Output = "ca*"
\`\`\``,t=[{title:"Hide one letter position",intuition:"Two equal-length words that differ only at this index leave the same pattern when the letter is hidden.",approach:"Keep both sides of the selected position and place a star between them.",hints:["How many characters do you skip before copying the suffix?"],code:`function solve(word, i) {
    return word.slice(0, i) + "*" + word.slice(i + 1);
}`,pythonCode:`def solve(word, i):
    return word[:i] + "*" + word[i + 1:]`,englishPseudocode:{javascript:`FUNCTION hide one letter position
    Keep the part before the selected letter
    Write a star in its place
    Attach the suffix after the hidden letter and return the pattern`,python:`FUNCTION hide one letter position
    Keep the part before the selected letter
    Write a star in its place
    Attach the suffix after the hidden letter and return the pattern`},walkthrough:`For hot with index 1, keep h before the selected position.
Replace o with a star and attach t.
Return h*t.`,pythonWalkthrough:`For hot with index 1, keep h before the selected position.
Replace o with a star and attach t.
Return h*t.`,explanation:"The position stays visible through the star; replacing a different position produces a different key.",timeComplexity:"O(L)",spaceComplexity:"O(L)",variables:{L:"Number of characters in the word."},example:`word = "hot"
i = 1
Output = "h*t"`}],n=[{args:["hot",1],want:"h*t"},{args:["a",0],want:"*"},{args:["cat",2],want:"ca*"}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
