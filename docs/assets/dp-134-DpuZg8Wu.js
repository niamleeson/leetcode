const a=`For “aaa” with {a, aa}, list the legal first words and the suffix left after each choice.

The dictionary is an ordered list of distinct nonempty words. Return [first word, remaining suffix] for every match in dictionary order.

**Examples**

\`\`\`text
text = "aaa"
words = ["a", "aa"]
Output = [["a", "aa"], ["aa", "a"]]
\`\`\`

\`\`\`text
text = "cat"
words = ["car", "c"]
Output = [["c", "at"]]
\`\`\``,t=[{title:"Choose the first piece",intuition:"A legal first piece must match the beginning exactly. Removing it exposes the smaller suffix for that branch. The dictionary contains distinct nonempty words.",approach:"Try the dictionary entries in order and return the unused tail after each matching entry.",hints:["Remove each matching dictionary prefix and inspect what remains."],code:`function solve(text, words) {
    let choices = [];
    for (const word of words) {
        if (text.startsWith(word)) {
            choices.push([word, text.slice(word.length)]);
        }
    }
    return choices;
}`,pythonCode:`def solve(text, words):
    choices = []
    for word in words:
        if text.startswith(word):
            choices.append([word, text[len(word):]])
    return choices`,englishPseudocode:{javascript:`FUNCTION list first pieces and the suffix left by each
    For each dictionary word in its given order:
        If it matches the beginning, pair it with the remaining suffix
    Return the pairs`,python:`FUNCTION list first pieces and the suffix left by each
    For each dictionary word in its given order:
        If it matches the beginning, pair it with the remaining suffix
    Return the pairs`},walkthrough:`1. For aaa the candidate a matches and leaves aa. Record [a,aa].
2. The candidate aa also matches and leaves a. Record [aa,a].
3. Return both entries in dictionary order.`,pythonWalkthrough:`1. For aaa the candidate a matches and leaves aa. Record [a,aa].
2. The candidate aa also matches and leaves a. Record [aa,a].
3. Return both entries in dictionary order.`,explanation:"Multiple words can be valid at the same starting position. Each returned suffix is a distinct smaller question for the next exercise.",timeComplexity:"O(K × (N + L))",spaceComplexity:"O(K × (N + L))",variables:{K:"Number of dictionary words.",N:"Length of the text.",L:"Maximum dictionary word length."},example:`text = "aaa"
words = ["a", "aa"]
Output = [["a", "aa"], ["aa", "a"]]`}],e=[{args:["aaa",["a","aa"]],want:[["a","aa"],["aa","a"]]},{args:["cat",["car","c"]],want:[["c","at"]]}],n={descriptionMarkdown:a,solutions:t,cases:e};export{e as cases,n as default,a as descriptionMarkdown,t as solutions};
