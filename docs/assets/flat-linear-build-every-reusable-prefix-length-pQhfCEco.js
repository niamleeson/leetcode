const e='For each position in a lowercase ASCII word, return the length of the longest proper prefix of the word so far that is also its suffix. A proper prefix is shorter than the whole prefix being considered.\n\n**Examples**\n\n```text\nword = "ababaa"\nOutput = [0, 0, 1, 2, 3, 1]\n```\n\n```text\nword = ""\nOutput = []\n```',t=[{args:["ababaa"],want:[0,0,1,2,3,1]},{args:[""],want:[]}],a=[{title:"Build every reusable prefix length",intuition:"An overlap that fails can fall back to its own shorter overlap. Those lengths are already in earlier table entries.",approach:"Start with a zero overlap at every position. For each new letter after the first. Return all overlap lengths.",hints:["If an overlap of length three fails, which table entry describes its best shorter overlap?"],code:`function solve(word) {
    const table = Array(word.length).fill(0);
    for (let i = 1; i < word.length; i++) {
        let size = table[i - 1];
        while (size > 0 && word[size] !== word[i]) size = table[size - 1];
        if (word[size] === word[i]) size++;
        table[i] = size;
    }
    return table;
}`,pythonCode:`def solve(word):
    table = [0] * len(word)
    for i in range(1, len(word)):
        size = table[i - 1]
        while size > 0 and word[size] != word[i]:
            size = table[size - 1]
        if word[size] == word[i]:
            size += 1
        table[i] = size
    return table`,englishPseudocode:{javascript:`FUNCTION build every reusable prefix length
    Start with a zero overlap at every position
    For each new letter after the first:
        Try extending the preceding overlap
        While the next letter disagrees, fall back to the shorter recorded overlap
        If the next available letter agrees, extend the overlap
        Save its final length here
    Return all overlap lengths`,python:`FUNCTION build every reusable prefix length
    Start with a zero overlap at every position
    For each new letter after the first:
        Try extending the preceding overlap
        While the next letter disagrees, fall back to the shorter recorded overlap
        If the next available letter agrees, extend the overlap
        Save its final length here
    Return all overlap lengths`},walkthrough:`1. For ababaa set the first length to 0. At b no prefix begins with b, so save 0.
2. The next a, b, a extend lengths to 1, 2 and 3.
3. At the last a, length 3 expects b; fall back to 1, which also expects b. Fall back to zero; the first a matches.
4. Return [0,0,1,2,3,1].`,pythonWalkthrough:`1. For ababaa set the first length to 0. At b no prefix begins with b, so save 0.
2. The next a, b, a extend lengths to 1, 2 and 3.
3. At the last a, length 3 expects b; fall back to 1, which also expects b. Fall back to zero; the first a matches.
4. Return [0,0,1,2,3,1].`,explanation:"Falling back keeps exactly a suffix that could still be the beginning of the word, and its length always decreases.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"length of the word, including the result"},example:`word = "ababaa"
Output = [0, 0, 1, 2, 3, 1]`}],n={descriptionMarkdown:e,cases:t,solutions:a};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
