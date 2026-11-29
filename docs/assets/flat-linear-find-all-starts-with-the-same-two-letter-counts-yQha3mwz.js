const t=`The lowercase word contains only a and b. Given nonnegative requested counts with positive sum, return all starts whose window contains exactly those counts.

**Examples**

\`\`\`text
word = "aabb"
copiesA = 1
copiesB = 1
Output = [1]
\`\`\`

\`\`\`text
word = "aaa"
copiesA = 2
copiesB = 0
Output = [0, 1]
\`\`\``,e=[{title:"Find all starts with the same two-letter counts",intuition:"With only two possible letters, the full window width and its count of a also determine its count of b.",approach:"Use the sum of the requested counts as the width. Move a window along the word, adjusting its count of a. For a full window with the requested count, record its start. Return all recorded starts.",hints:["If a width-four window has three a letters, how many b letters are left?"],code:`function solve(word, copiesA, copiesB) {
    const width = copiesA + copiesB;
    const out = [];
    let count = 0;
    for (let r = 0; r < word.length; r++) {
        if (word[r] === "a") {
            count += 1;
        }
        if (r >= width && word[r - width] === "a") {
            count -= 1;
        }
        if (r + 1 >= width && count === copiesA) {
            out.push(r - width + 1);
        }
    }
    return out;
}`,pythonCode:`def solve(word, copiesA, copiesB):
    width = copiesA + copiesB
    out = []
    count = 0
    for r in range(len(word)):
        if word[r] == "a":
            count += 1
        if r >= width and word[r - width] == "a":
            count -= 1
        if r + 1 >= width and count == copiesA:
            out.append(r - width + 1)
    return out`,englishPseudocode:{javascript:`FUNCTION find all starts with the same two-letter counts
    Use the sum of the requested counts as the width
    Move a window along the word, adjusting its count of a
    For a full window with the requested count, record its start
    Return all recorded starts`,python:`FUNCTION find all starts with the same two-letter counts
    Use the sum of the requested counts as the width
    Move a window along the word, adjusting its count of a
    For a full window with the requested count, record its start
    Return all recorded starts`},walkthrough:`1. In "aabb" seek one a and one b. Width is two.
2. The full windows aa, ab, bb have respectively two, one, and zero a letters.
3. Only ab qualifies. Return [1].`,pythonWalkthrough:`1. In "aabb" seek one a and one b. Width is two.
2. The full windows aa, ab, bb have respectively two, one, and zero a letters.
3. Only ab qualifies. Return [1].`,explanation:"The fixed alphabet is essential: in a larger alphabet, a non-a letter need not be b.",timeComplexity:"O(N)",spaceComplexity:"O(P)",variables:{N:"number of letters",P:"number of returned starts"},example:`word = "aabb"
copiesA = 1
copiesB = 1
Output = [1]`}],n=[{args:["aabb",1,1],want:[1]},{args:["aaa",2,0],want:[0,1]},{args:["",0,1],want:[]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
