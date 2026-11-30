const e=`Given words and a target word, return the last matching zero-based index. Return -1 if it never appears.

**Examples**

\`\`\`text
words = ["red", "blue", "red"]
target = "red"
Output = 2
\`\`\`

\`\`\`text
words = ["blue"]
target = "red"
Output = -1
\`\`\``,t=[{title:"Remember the latest matching position",intuition:"A newer occurrence replaces the old position. The initial marker must differ from every valid index, including zero.",approach:"Initialize the saved index to minus one. Replace it on every match during a left-to-right scan.",hints:["Should the first occurrence survive a later match?"],code:`function solve(words, target) {
    let last = -1;
    for (let i = 0; i < words.length; i++) {
        if (words[i] === target) last = i;
    }
    return last;
}`,pythonCode:`def solve(words, target):
    last = -1
    for i, word in enumerate(words):
        if word == target:
            last = i
    return last`,englishPseudocode:{javascript:`FUNCTION remember the latest matching position
    Begin with a marker for no match
    Visit each word and its index
        On a match, replace the marker with this newer index
    Return the last recorded position`,python:`FUNCTION remember the latest matching position
    Begin with a marker for no match
    Visit each word and its index
        On a match, replace the marker with this newer index
    Return the last recorded position`},explanation:"The saved index always refers to the rightmost match in the prefix already read. An absent word leaves its marker untouched.",walkthrough:"For [red,blue,red] seek red. At index 0 save 0. At index 1 keep 0. At index 2 replace it with 2. Return 2.",pythonWalkthrough:"For [red,blue,red] seek red. At index 0 save 0. At index 1 keep 0. At index 2 replace it with 2. Return 2.",example:`words = ["red", "blue", "red"]
target = "red"
Output = 2`,timeComplexity:"O(N × L)",spaceComplexity:"O(1)",variables:{N:"number of words",L:"maximum length of a compared word"}}],r=[{args:[["red","blue","red"],"red"],want:2},{args:[["blue"],"red"],want:-1},{args:[["red"],"red"],want:0}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
