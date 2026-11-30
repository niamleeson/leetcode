const e=`Return the shortest index distance between word1 and word2 in wordsDict. Both distinct words occur.

**Examples**

\`\`\`text
wordsDict = ["a", "x", "b", "a"]
word1 = "a"
word2 = "b"
Output = 1
\`\`\`

\`\`\`text
wordsDict = ["b", "x", "x", "a"]
word1 = "a"
word2 = "b"
Output = 3
\`\`\``,t=[{title:"Find the smallest gap between the two words",intuition:"Only the latest occurrence of the other word can make the closest pair ending here. Every earlier occurrence is farther away.",approach:"Track the most recent slot for each word and compare the two slots after each update. Save the smallest completed gap.",hints:["For the word just encountered, which earlier occurrence of the other word is closest?"],code:`function shortestDistance(wordsDict, word1, word2) {
    let a = -1;
    let b = -1;
    let best = wordsDict.length;
    for (let i = 0; i < wordsDict.length; i++) {
        if (wordsDict[i] === word1) a = i;
        if (wordsDict[i] === word2) b = i;
        if (a !== -1 && b !== -1) best = Math.min(best, Math.abs(a - b));
    }
    return best;
}`,pythonCode:`class Solution:
    def shortestDistance(self, wordsDict, word1, word2):
        a = b = -1
        best = len(wordsDict)
        for i, word in enumerate(wordsDict):
            if word == word1:
                a = i
            if word == word2:
                b = i
            if a != -1 and b != -1:
                best = min(best, abs(a - b))
        return best`,englishPseudocode:{javascript:`FUNCTION find the smallest gap between the two words
    Mark both words unseen and start with a distance as large as the row
    Visit each word and its position
        Update the corresponding latest position on a match
        Once both words have appeared, keep the closer of this pair and the saved best
    Return the smallest distance`,python:`FUNCTION find the smallest gap between the two words
    Mark both words unseen and start with a distance as large as the row
    Visit each word and its position
        Update the corresponding latest position on a match
        Once both words have appeared, keep the closer of this pair and the saved best
    Return the smallest distance`},explanation:"For any right endpoint, the nearest earlier occurrence of the other word gives the best pair ending there. Comparing these pairs covers the global minimum.",walkthrough:"For [a,x,b,a], seek a and b. Index 0 saves a=0. Index 1 changes nothing. Index 2 saves b=2 and gives gap 2. Index 3 saves a=3 and gives gap 1. Return 1.",pythonWalkthrough:"For [a,x,b,a], seek a and b. Index 0 saves a=0. Index 1 changes nothing. Index 2 saves b=2 and gives gap 2. Index 3 saves a=3 and gives gap 1. Return 1.",example:`wordsDict = ["a", "x", "b", "a"]
word1 = "a"
word2 = "b"
Output = 1`,timeComplexity:"O(N × L)",spaceComplexity:"O(1)",variables:{N:"number of input words",L:"maximum length of a compared word"}}],n=[{args:[["a","x","b","a"],"a","b"],want:1},{args:[["b","x","x","a"],"a","b"],want:3}],a="shortestDistance",s={descriptionMarkdown:e,solutions:t,cases:n,entryPoint:a};export{n as cases,s as default,e as descriptionMarkdown,a as entryPoint,t as solutions};
