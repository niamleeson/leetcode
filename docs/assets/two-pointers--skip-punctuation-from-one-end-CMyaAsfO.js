const t=`In an ASCII string, return the index of the first letter or digit at or after start. Return the string length if there is none. Start may equal the length.

**Examples**

\`\`\`text
text = "a, !B"
start = 1
Output = 4
\`\`\`

\`\`\`text
text = ".."
start = 0
Output = 2
\`\`\`

\`\`\`text
text = "3"
start = 0
Output = 0
\`\`\``,n=[{title:"Skip punctuation from one end",intuition:"Ignoring punctuation means moving a pointer until it reaches a character that participates in a comparison.",approach:"While a character remains and it is punctuation or whitespace. Return the first usable position or the end.",hints:["Check the end of the string before inspecting its character."],code:`function solve(text, start) {
    while (start < text.length && !/[A-Za-z0-9]/.test(text[start])) {
        start++;
    }
    return start;
}`,pythonCode:`def solve(text, start):
    while start < len(text) and not text[start].isalnum():
        start += 1
    return start`,englishPseudocode:{javascript:`FUNCTION skip punctuation from one end
    While a character remains and it is punctuation or whitespace:
        Move ahead one position
    Return the first usable position or the end`,python:`FUNCTION skip punctuation from one end
    While a character remains and it is punctuation or whitespace:
        Move ahead one position
    Return the first usable position or the end`},walkthrough:`Starting at 1 in a, !B, skip the comma at 1, space at 2, and exclamation at 3.
B at 4 is a letter. Stop.
Return 4.`,pythonWalkthrough:`Starting at 1 in a, !B, skip the comma at 1, space at 2, and exclamation at 3.
B at 4 is a letter. Stop.
Return 4.`,explanation:"A comparison can run the same skip on the right from the opposite direction, then compare the two usable characters.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of ASCII characters."},example:`text = "a, !B"
start = 1
Output = 4`}],e=[{args:["a, !B",1],want:4},{args:["..",0],want:2},{args:["3",0],want:0}],a={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
