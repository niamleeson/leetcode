const e=`Return the indices of the words containing x. Emit each qualifying word index once.

**Examples**

\`\`\`text
words = ["leet", "code"]
x = "e"
Output = [0, 1]
\`\`\`

\`\`\`text
words = ["abc", "bcd", "aaaa", "cbc"]
x = "a"
Output = [0, 2]
\`\`\``,n=[{title:"Keep the position of each qualifying word",intuition:"The membership check decides whether to keep a word. Its position supplies the answer you record.",hints:["If a word contains three copies of x, how many positions in the input list does that word occupy?"],approach:"Visit the word positions in order. Append the current index whenever the word contains the requested character.",code:`var findWordsContaining = function(words, x) {
    const result = [];
    for (let i = 0; i < words.length; i++) {
        if (words[i].includes(x)) {
            result.push(i);
        }
    }
    return result;
};`,pythonCode:`class Solution:
    def findWordsContaining(self, words, x):
        result = []
        for i, word in enumerate(words):
            if x in word:
                result.append(i)
        return result`,englishPseudocode:{javascript:`FUNCTION find the positions of qualifying words
    Start an empty answer
    Visit each word together with its position
        If the word contains the requested character:
            Record its position once
    Return the recorded positions`,python:`FUNCTION find the positions of qualifying words
    Start an empty answer
    Visit each word together with its position
        If the word contains the requested character:
            Record its position once
    Return the recorded positions`},walkthrough:`For words [leet, code] and x = e:
Position 0: leet contains e, so record 0 once → [0].
Position 1: code contains e, so record 1 → [0, 1].
Return [0, 1].`,pythonWalkthrough:`For words [leet, code] and x = e:
Position 0: leet contains e, so record 0 once → [0].
Position 1: code contains e, so record 1 → [0, 1].
Return [0, 1].`,explanation:"Every input word receives one membership check. A successful check appends the index, so repeated characters cannot duplicate that index.",timeComplexity:"O(C)",spaceComplexity:"O(K + 1)",variables:{C:"total characters across the nonempty input words",K:"number of matching words in the returned list"},example:`words = ["leet", "code"]
x = "e"
Output = [0, 1]`}],t=[{args:[["leet","code"],"e"],want:[0,1]},{args:[["abc","bcd","aaaa","cbc"],"a"],want:[0,2]},{args:[["abc"],"z"],want:[]}],o="findWordsContaining",i={descriptionMarkdown:e,solutions:n,cases:t,entryPoint:o};export{t as cases,i as default,e as descriptionMarkdown,o as entryPoint,n as solutions};
