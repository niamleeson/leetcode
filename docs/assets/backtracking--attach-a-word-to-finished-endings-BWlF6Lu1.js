const e=`Given one nonempty word and a list of possible completed suffix sentences, return the sentences formed by placing the word first. An empty string represents one valid empty ending. An empty list represents no possible endings. Words contain lowercase ASCII letters.

**Examples**

\`\`\`text
word = "red"
endings = ["fox", ""]
Output = ["red fox", "red"]
\`\`\`

\`\`\`text
word = "red"
endings = []
Output = []
\`\`\`

\`\`\`text
word = "a"
endings = [""]
Output = ["a"]
\`\`\``,n=[{title:"Attach a word to finished endings",intuition:"A chosen prefix makes one sentence per valid ending. A valid empty ending completes the prefix as a sentence in its own right.",approach:"Create one full sentence per suffix sentence. Use the word alone for an empty ending and add one space before a nonempty ending.",hints:["How many answers should a prefix produce if its suffix cannot be completed?"],code:`function solve(word, endings) {
    const sentences = [];
    for (const ending of endings) {
        if (ending === "") {
            sentences.push(word);
        } else {
            sentences.push(word + " " + ending);
        }
    }
    return sentences;
}`,pythonCode:`def solve(word, endings):
    sentences = []
    for ending in endings:
        if ending == "":
            sentences.append(word)
        else:
            sentences.append(word + " " + ending)
    return sentences`,englishPseudocode:{javascript:`FUNCTION attach a word to finished endings
    Begin with no completed sentences
    For each valid ending:
        If the ending is empty, record just the first word
        Otherwise join the first word and ending with one space
    Return the sentences`,python:`FUNCTION attach a word to finished endings
    Begin with no completed sentences
    For each valid ending:
        If the ending is empty, record just the first word
        Otherwise join the first word and ending with one space
    Return the sentences`},walkthrough:`The first word is red. The endings are fox and the empty string.
Join red to fox and record red fox.
The empty ending completes red by itself. Return ["red fox", "red"].`,pythonWalkthrough:`The first word is red. The endings are fox and the empty string.
Join red to fox and record red fox.
The empty ending completes red by itself. Return ["red fox", "red"].`,explanation:"A completed suffix yields one way to end a sentence; an impossible suffix produces no branch at all.",timeComplexity:"O(L + 1)",spaceComplexity:"O(L + 1)",variables:{L:"Combined length of the returned sentences, including spaces."},example:`word = "red"
endings = ["fox", ""]
Output = ["red fox", "red"]`}],t=[{args:["red",["fox",""]],want:["red fox","red"]},{args:["red",[]],want:[]},{args:["a",[""]],want:["a"]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
