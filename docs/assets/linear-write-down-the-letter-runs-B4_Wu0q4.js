const t='Return the run-length encoding of a lowercase ASCII word as [letter, count] pairs. Consecutive runs of different letters stay separate.\n\n**Examples**\n\n```text\nword = "aabba"\nOutput = [["a", 2], ["b", 2], ["a", 1]]\n```\n\n```text\nword = ""\nOutput = []\n```',e=[{title:"Write down the letter runs",intuition:"Once a run is fully measured, its first different letter starts the next run.",approach:"For each run, move the end over matching letters, save the letter and length, then start at the end.",hints:["Should two appearances of a separated by b combine?"],code:`function solve(word) {
    const runs = [];
    let start = 0;
    while (start < word.length) {
        let end = start + 1;
        while (end < word.length && word[end] === word[start]) end++;
        runs.push([word[start], end - start]);
        start = end;
    }
    return runs;
}`,pythonCode:`def solve(word):
    runs = []
    start = 0
    while start < len(word):
        end = start + 1
        while end < len(word) and word[end] == word[start]:
            end += 1
        runs.append([word[start], end - start])
        start = end
    return runs`,englishPseudocode:{javascript:`FUNCTION write down the letter runs
    Start an empty record of runs
    While letters remain:
        Find the first position after the current group of equal letters
        Record its letter and the number of copies
        Start the next group at that first unprocessed position
    Return the groups in order`,python:`FUNCTION write down the letter runs
    Start an empty record of runs
    While letters remain:
        Find the first position after the current group of equal letters
        Record its letter and the number of copies
        Start the next group at that first unprocessed position
    Return the groups in order`},walkthrough:`1. For 'aabba', the two initial a letters form [a, 2].
2. The two b letters form [b, 2].
3. The final a begins its own run [a, 1].
4. Return those three pairs in order.`,pythonWalkthrough:`1. For 'aabba', the two initial a letters form [a, 2].
2. The two b letters form [b, 2].
3. The final a begins its own run [a, 1].
4. Return those three pairs in order.`,explanation:"Each character belongs to exactly one contiguous run. Total work is linear even with a loop inside a loop.",timeComplexity:"O(N)",spaceComplexity:"O(R)",variables:{N:"number of input letters",R:"number of runs in the returned list"},example:`word = "aabba"
Output = [["a", 2], ["b", 2], ["a", 1]]`}],n=[{args:["aabba"],want:[["a",2],["b",2],["a",1]]},{args:[""],want:[]},{args:["aaa"],want:[["a",3]]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
