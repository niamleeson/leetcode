const t=`Given distinct lowercase words of the same nonzero length, a valid letter position i, and a pattern with a star at i, index the words by their pattern at i. Return the bucket for the supplied pattern in input order, or an empty list.

**Examples**

\`\`\`text
words = ["hot", "dot", "hit", "hut"]
i = 1
pattern = "h*t"
Output = ["hot", "hit", "hut"]
\`\`\`

\`\`\`text
words = ["cat", "cot"]
i = 1
pattern = "d*g"
Output = []
\`\`\`

\`\`\`text
words = []
i = 0
pattern = "*"
Output = []
\`\`\``,e=[{title:"Look up a word-pattern bucket",intuition:"Using the masked word as a key groups all words consistent with those fixed letters. Every later lookup can go straight to its candidates.",approach:"Index the original words under their masked spellings. One lookup by the requested masked spelling retrieves its complete bucket.",hints:["The masked spelling chooses the bucket; which spelling should you store in it?"],code:`function solve(words, i, pattern) {
    const buckets = new Map();
    for (const word of words) {
        const key = word.slice(0, i) + "*" + word.slice(i + 1);
        if (!buckets.has(key)) {
            buckets.set(key, []);
        }
        buckets.get(key).push(word);
    }
    return buckets.get(pattern) ?? [];
}`,pythonCode:`def solve(words, i, pattern):
    buckets = {}
    for word in words:
        key = word[:i] + "*" + word[i + 1:]
        if key not in buckets:
            buckets[key] = []
        buckets[key].append(word)
    return buckets.get(pattern, [])`,englishPseudocode:{javascript:`FUNCTION look up a word-pattern bucket
    Begin with no pattern buckets
    For each word:
        Hide the selected position to obtain its key
        If this key is new, start an empty bucket
        Add the original word to its bucket
    Return the requested bucket, or an empty list if it does not exist`,python:`FUNCTION look up a word-pattern bucket
    Begin with no pattern buckets
    For each word:
        Hide the selected position to obtain its key
        If this key is new, start an empty bucket
        Add the original word to its bucket
    Return the requested bucket, or an empty list if it does not exist`},walkthrough:`At index 1, hot makes h*t, so its bucket starts [hot].
dot makes d*t. hit makes h*t and joins hot. hut also makes h*t and joins them.
Look up h*t and return ["hot", "hit", "hut"].`,pythonWalkthrough:`At index 1, hot makes h*t, so its bucket starts [hot].
dot makes d*t. hit makes h*t and joins hot. hut also makes h*t and joins them.
Look up h*t and return ["hot", "hit", "hut"].`,explanation:"Indexing all positions gives the full Word Ladder neighbor table. When exploring, omit the current word itself via the visited check.",timeComplexity:"O(W × L + 1)",spaceComplexity:"O(W × L + 1)",variables:{W:"Number of input words.",L:"Characters per word; copied pattern keys may be this long."},example:`words = ["hot", "dot", "hit", "hut"]
i = 1
pattern = "h*t"
Output = ["hot", "hit", "hut"]`}],n=[{args:[["hot","dot","hit","hut"],1,"h*t"],want:["hot","hit","hut"]},{args:[["cat","cot"],1,"d*g"],want:[]},{args:[[],0,"*"],want:[]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
