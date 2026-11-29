const e='Model a shell frequency report using a string of lowercase words separated by whitespace. Return the distinct words ordered by descending count. Break ties alphabetically.\n\n**Examples**\n\n```text\nline = "red blue red ant"\nOutput = ["red", "ant", "blue"]\n```\n\n```text\nline = "   "\nOutput = []\n```',t=[{title:"Finish a word-frequency report",intuition:"Sorting the distinct words finishes the report once their counts are known.",approach:"Split the text wherever a gap separates words. Count one occurrence for each word you read. Order distinct words by decreasing count, then alphabetically within a tie. Return the ordered words.",hints:["Sorting the distinct words finishes the report once their counts are known."],code:`function solve(line) {
    const counts = new Map();
    for (const word of line.match(/[a-z]+/g) || []) counts.set(word, (counts.get(word) || 0) + 1);
    return [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || (a < b ? -1 : a > b ? 1 : 0));
}`,pythonCode:`def solve(line):
    counts = {}
    for word in line.split():
        counts[word] = counts.get(word, 0) + 1
    return sorted(counts, key=lambda word: (-counts[word], word))`,englishPseudocode:{javascript:`FUNCTION Finish a word-frequency report
    Split the text wherever a gap separates words.
    Count one occurrence for each word you read.
    Order distinct words by decreasing count, then alphabetically within a tie.
    Return the ordered words.`,python:`FUNCTION Finish a word-frequency report
    Split the text wherever a gap separates words.
    Count one occurrence for each word you read.
    Order distinct words by decreasing count, then alphabetically within a tie.
    Return the ordered words.`},walkthrough:`1. Split into red, blue, red, ant.
2. Red appears twice. Blue and ant each appear once.
3. Put red first and break the tie alphabetically. Return ["red","ant","blue"].`,pythonWalkthrough:`1. Split into red, blue, red, ant.
2. Red appears twice. Blue and ant each appear once.
3. Put red first and break the tie alphabetically. Return ["red","ant","blue"].`,explanation:"Every occurrence belongs to one word. Sorting by its count and then by its spelling implements both ranking rules.",timeComplexity:"O(L + U log U × W)",spaceComplexity:"O(L)",variables:{L:"number of input characters",U:"number of distinct words",W:"maximum word length, affecting spelling comparisons"},example:`line = "red blue red ant"
Output = ["red", "ant", "blue"]`}],n=[{args:["red blue red ant"],want:["red","ant","blue"]},{args:["   "],want:[]},{args:[""],want:[]},{args:["ab cat ab ab"],want:["ab","cat"]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
