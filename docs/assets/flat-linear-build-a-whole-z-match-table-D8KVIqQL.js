const e='For each position after the first, return how many letters match the beginning of this lowercase ASCII word. Use zero for the first position. Reuse the rightmost known matching interval.\n\n**Examples**\n\n```text\nword = "aaab"\nOutput = [0, 2, 1, 0]\n```\n\n```text\nword = ""\nOutput = []\n```',t=[{args:["aaab"],want:[0,2,1,0]},{args:[""],want:[]}],n=[{title:"Build a whole Z match table",intuition:"A position inside the current matching interval can borrow a prefix match, but agreement beyond the interval still needs testing.",approach:"Start with zero match lengths and an empty matching interval. For each position after the first. Return the match lengths.",hints:["Which boundary limits the length that can be borrowed safely?"],code:`function solve(word) {
    const z = Array(word.length).fill(0);
    let left = 0;
    let end = 0;
    for (let i = 1; i < word.length; i++) {
        if (i < end) z[i] = Math.min(z[i - left], end - i);
        while (i + z[i] < word.length && word[z[i]] === word[i + z[i]]) z[i]++;
        if (i + z[i] > end) {
            left = i;
            end = i + z[i];
        }
    }
    return z;
}`,pythonCode:`def solve(word):
    z = [0] * len(word)
    left = 0
    end = 0
    for i in range(1, len(word)):
        if i < end:
            z[i] = min(z[i - left], end - i)
        while i + z[i] < len(word) and word[z[i]] == word[i + z[i]]:
            z[i] += 1
        if i + z[i] > end:
            left = i
            end = i + z[i]
    return z`,englishPseudocode:{javascript:`FUNCTION build a whole z match table
    Start with zero match lengths and an empty matching interval
    For each position after the first:
        If it is inside the interval, borrow the corresponding prefix match up to the interval end
        Compare letters just beyond the known match until agreement stops
        If the match reaches farther right, remember its interval
    Return the match lengths`,python:`FUNCTION build a whole z match table
    Start with zero match lengths and an empty matching interval
    For each position after the first:
        If it is inside the interval, borrow the corresponding prefix match up to the interval end
        Compare letters just beyond the known match until agreement stops
        If the match reaches farther right, remember its interval
    Return the match lengths`},walkthrough:`1. For aaab, index 1 matches two a letters before b. Save length 2 and interval [1,3).
2. Index 2 is inside: borrow one remaining a. The next comparison meets b, so keep length 1.
3. At index 3 the first letter a disagrees with b. Return [0,2,1,0].`,pythonWalkthrough:`1. For aaab, index 1 matches two a letters before b. Save length 2 and interval [1,3).
2. Index 2 is inside: borrow one remaining a. The next comparison meets b, so keep length 1.
3. At index 3 the first letter a disagrees with b. Return [0,2,1,0].`,explanation:"Every fresh comparison extending the known right boundary pays for one new position. A comparison that stops a match occurs at most once per start.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of letters; space includes the table"},example:`word = "aaab"
Output = [0, 2, 1, 0]`}],i={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
