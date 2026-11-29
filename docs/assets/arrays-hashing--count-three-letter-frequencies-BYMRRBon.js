const e='For a word containing only a, b, and c, return their occurrence counts in that order.\n\n**Examples**\n\n```text\nword = "bab"\nOutput = [1, 2, 0]\n```\n\n```text\nword = ""\nOutput = [0, 0, 0]\n```',t=[{title:"Count three letter frequencies",intuition:"Counts preserve multiplicity while ignoring the order in which letters appeared.",approach:"Start the three letter counts at zero. Return the three counts.",hints:["Choose the same slot every time you see a particular letter."],code:`function solve(word) {
    const counts = [0, 0, 0];
    const letters = "abc";
    for (const letter of word) {
        const slot = letters.indexOf(letter);
        counts[slot] += 1;
    }
    return counts;
}`,pythonCode:`def solve(word):
    counts = [0, 0, 0]
    letters = "abc"
    for letter in word:
        slot = letters.index(letter)
        counts[slot] += 1
    return counts`,englishPseudocode:{javascript:`FUNCTION count three letter frequencies
    Start the three letter counts at zero
    For each letter:
        Find its dedicated slot and record one more occurrence
    Return the three counts`,python:`FUNCTION count three letter frequencies
    Start the three letter counts at zero
    For each letter:
        Find its dedicated slot and record one more occurrence
    Return the three counts`},walkthrough:`Start [0, 0, 0].
Reading b gives [0, 1, 0]. Reading a gives [1, 1, 0].
Reading b again gives [1, 2, 0]. Return these counts.`,pythonWalkthrough:`Start [0, 0, 0].
Reading b gives [0, 1, 0]. Reading a gives [1, 1, 0].
Reading b again gives [1, 2, 0]. Return these counts.`,explanation:"Two words over this alphabet are rearrangements exactly when their three counts agree. An alphabet of fixed size needs a fixed number of counters.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of letters in the word."},example:`word = "bab"
Output = [1, 2, 0]`}],n=[{args:["bab"],want:[1,2,0]},{args:[""],want:[0,0,0]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
