const e='A text line contains lowercase words separated by spaces. Return each word’s frequency as a dictionary. An empty or spaces-only line contains no words. This models the counting stage of a word-frequency shell pipeline.\n\n**Examples**\n\n```text\nline = "  red blue red "\nOutput = {"red": 2, "blue": 1}\n```\n\n```text\nline = "   "\nOutput = {}\n```',t=[{title:"Count occurrences of each word",intuition:"The first occurrence starts a tally. Each later occurrence of the same word increases it.",approach:"Begin with an empty dictionary of tallies. For every word on the line: Add one to that word’s tally, starting it at zero if needed. Return the tallies.",hints:["Split into whole words before counting."],code:`function solve(line) {
    const counts = Object.create(null);
    const words = line.trim() === "" ? [] : line.trim().split(/\\s+/);
    for (const word of words) {
        counts[word] = (counts[word] ?? 0) + 1;
    }
    return counts;
}`,pythonCode:`def solve(line):
    counts = {}
    for word in line.split():
        counts[word] = counts.get(word, 0) + 1
    return counts`,englishPseudocode:{javascript:`FUNCTION Count occurrences of each word with line
    Begin with an empty dictionary of tallies.
    For every word on the line:
        Add one to that word’s tally, starting it at zero if needed.
    Return the tallies.`,python:`FUNCTION Count occurrences of each word with line
    Begin with an empty dictionary of tallies.
    For every word on the line:
        Add one to that word’s tally, starting it at zero if needed.
    Return the tallies.`},walkthrough:`1. Split into red, blue and red.
2. Start red at 1. Start blue at 1.
3. The last word raises red to 2. Return {"red": 2, "blue": 1}.`,pythonWalkthrough:`1. Split into red, blue and red.
2. Start red at 1. Start blue at 1.
3. The last word raises red to 2. Return {"red": 2, "blue": 1}.`,explanation:"The usual shell pipeline sorts word lines before `uniq -c` so equal words are adjacent. Here a dictionary accumulates the same tallies.",timeComplexity:"O(C) expected",spaceComplexity:"O(C)",variables:{C:"characters in the input line"},example:`line = "  red blue red "
Output = {"red": 2, "blue": 1}`}],n=[{args:["  red blue red "],want:{red:2,blue:1}},{args:["   "],want:{}},{args:["blue"],want:{blue:1}}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
