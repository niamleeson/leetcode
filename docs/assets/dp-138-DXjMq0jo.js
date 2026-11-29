const t=`Reuse the boundaries but count every successful continuation. With “aaa” and {a, aa}, return three.

Use a list of distinct nonempty words. Each can be used any number of times.

**Examples**

\`\`\`text
text = "aaa"
words = ["a", "aa"]
Output = 3
\`\`\`

\`\`\`text
text = "ab"
words = ["a"]
Output = 0
\`\`\`

\`\`\`text
text = ""
words = []
Output = 1
\`\`\``,n=[{title:"Count valid splits",intuition:"Splits with different first words are disjoint. For each matching word, its suffix count tells how many full splits it can begin.",approach:"Work backward from one empty continuation. For each matching word, add the count for the suffix following it.",hints:["How many completions follow a fixed legal first word?"],code:`function solve(text, words) {
    let n = text.length;
    let ways = Array(n + 1).fill(0);
    ways[n] = 1;
    for (let start = n - 1; start > -1; start--) {
        for (const word of words) {
            if (text.startsWith(word, start)) {
                ways[start] += ways[start + word.length];
            }
        }
    }
    return ways[0];
}`,pythonCode:`def solve(text, words):
    n = len(text)
    ways = [0] * (n + 1)
    ways[n] = 1
    for start in range(n - 1, -1, -1):
        for word in words:
            if text.startswith(word, start):
                ways[start] += ways[start + len(word)]
    return ways[0]`,englishPseudocode:{javascript:`FUNCTION count all dictionary splits
    Give the empty suffix one completed split
    Read start positions backward:
        For each word that fits at this start, add all splits of its remaining suffix
    Return the count at the beginning`,python:`FUNCTION count all dictionary splits
    Give the empty suffix one completed split
    Read start positions backward:
        For each word that fits at this start, add all splits of its remaining suffix
    Return the count at the beginning`},walkthrough:`1. At the end of aaa there is one empty split.
2. At position 2 only a fits, so ways=1.
3. At position 1, a leads to 1 way and aa leads to the empty split. Total 2.
4. At position 0, a leads to 2 ways and aa leads to 1. Return 3.`,pythonWalkthrough:`1. At the end of aaa there is one empty split.
2. At position 2 only a fits, so ways=1.
3. At position 1, a leads to 1 way and aa leads to the empty split. Total 2.
4. At position 0, a leads to 2 ways and aa leads to 1. Return 3.`,explanation:"Switching from a boolean to a count requires keeping all successful choices. Stopping at the first success would discard valid splits.",timeComplexity:"O(N × K × L)",spaceComplexity:"O(N)",variables:{N:"Length of the text.",K:"Number of distinct nonempty dictionary words.",L:"Maximum dictionary word length."},example:`text = "aaa"
words = ["a", "aa"]
Output = 3`}],a=[{args:["aaa",["a","aa"]],want:3},{args:["ab",["a"]],want:0},{args:["",[]],want:1}],s={descriptionMarkdown:t,solutions:n,cases:a};export{a as cases,s as default,t as descriptionMarkdown,n as solutions};
