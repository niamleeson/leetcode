const t=`Given “sunrise” and the dictionary {sun, rise}, return the one boundary that leaves two dictionary words.

Return the first valid boundary as a prefix length, or -1 if none exists. Both parts must be nonempty.

**Examples**

\`\`\`text
text = "sunrise"
words = ["sun", "rise"]
Output = 3
\`\`\`

\`\`\`text
text = "aaaa"
words = ["a"]
Output = -1
\`\`\`

\`\`\`text
text = "aa"
words = ["a"]
Output = 1
\`\`\``,e=[{title:"Cut a word once",intuition:"Every single interior cut divides the word into exactly two nonempty parts. Checking both parts against the dictionary establishes whether that cut works.",approach:"Visit each interior split from left to right and return the first one where both pieces are in the dictionary.",hints:["Check the letters on both sides of one boundary."],code:`function solve(text, words) {
    let known = new Set(words);
    for (let cut = 1; cut < text.length; cut++) {
        if (known.has(text.slice(0, cut)) && known.has(text.slice(cut))) {
            return cut;
        }
    }
    return -1;
}`,pythonCode:`def solve(text, words):
    known = set(words)
    for cut in range(1, len(text)):
        if text[:cut] in known and text[cut:] in known:
            return cut
    return -1`,englishPseudocode:{javascript:`FUNCTION find a cut making two dictionary words
    Collect the dictionary into a membership lookup
    For each boundary between letters:
        If the prefix and suffix are both words, return that boundary
    Return negative one if no cut works`,python:`FUNCTION find a cut making two dictionary words
    Collect the dictionary into a membership lookup
    For each boundary between letters:
        If the prefix and suffix are both words, return that boundary
    Return negative one if no cut works`},walkthrough:`1. Try s and su as the leading part. Neither belongs to {sun, rise}.
2. At index 3 the prefix is sun and the suffix is rise. Both belong.
3. Return 3, the number of letters before the cut.`,pythonWalkthrough:`1. Try s and su as the leading part. Neither belongs to {sun, rise}.
2. At index 3 the prefix is sun and the suffix is rise. Both belong.
3. Return 3, the number of letters before the cut.`,explanation:"Testing the two pieces together matters. A valid leading word alone cannot guarantee that the remaining characters form a second word.",timeComplexity:"O(D + N²)",spaceComplexity:"O(D + N)",variables:{D:"Total number of letters across the dictionary entries.",N:"Length of the text."},example:`text = "sunrise"
words = ["sun", "rise"]
Output = 3`}],n=[{args:["sunrise",["sun","rise"]],want:3},{args:["aaaa",["a"]],want:-1},{args:["aa",["a"]],want:1}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
