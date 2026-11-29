const e=`For “abba”, mark one-letter ranges first, then longer ranges whose inside answers are ready. Return all palindromic ranges.

Each result is an inclusive zero-based [start, end] pair. Order pairs by length and then start.

**Examples**

\`\`\`text
text = "abba"
Output = [[0, 0], [1, 1], [2, 2], [3, 3], [1, 2], [0, 3]]
\`\`\`

\`\`\`text
text = "a"
Output = [[0, 0]]
\`\`\`

\`\`\`text
text = ""
Output = []
\`\`\``,n=[{title:"Fill palindromes by length",intuition:"Test ranges in increasing length so their insides are available. Return inclusive, zero-based index pairs ordered by length and then start.",approach:"Fill a range table in length order, then collect every true interval using inclusive positions.",hints:["Which shorter range sits inside the current endpoints?"],code:`function solve(text) {
    let n = text.length;
    let pal = Array.from({ length: n }, () => Array(n).fill(false));
    for (let size = 1; size < n + 1; size++) {
        for (let lo = 0; lo < (n - size) + 1; lo++) {
            let hi = (lo + size) - 1;
            if (text[lo] === text[hi]) {
                pal[lo][hi] = size <= 2 || pal[lo + 1][hi - 1];
            }
        }
    }
    let ranges = [];
    for (let size = 1; size < n + 1; size++) {
        for (let lo = 0; lo < (n - size) + 1; lo++) {
            let hi = (lo + size) - 1;
            if (pal[lo][hi]) {
                ranges.push([lo, hi]);
            }
        }
    }
    return ranges;
}`,pythonCode:`def solve(text):
    n = len(text)
    pal = [[False] * n for _ in range(n)]
    for size in range(1, n + 1):
        for lo in range(n - size + 1):
            hi = lo + size - 1
            if text[lo] == text[hi]:
                pal[lo][hi] = size <= 2 or pal[lo+1][hi-1]

    ranges = []
    for size in range(1, n + 1):
        for lo in range(n - size + 1):
            hi = lo + size - 1
            if pal[lo][hi]:
                ranges.append([lo, hi])
    return ranges`,englishPseudocode:{javascript:`FUNCTION collect every palindromic range
    Examine ranges from shortest to longest:
        Mark a matching pair of ends if the range has at most two letters or its inside is already palindromic
    Gather all marked start and end pairs in the same order
    Return the pairs`,python:`FUNCTION collect every palindromic range
    Examine ranges from shortest to longest:
        Mark a matching pair of ends if the range has at most two letters or its inside is already palindromic
    Gather all marked start and end pairs in the same order
    Return the pairs`},walkthrough:`1. On abba the four single letters give [0,0], [1,1], [2,2], [3,3].
2. At length two only bb matches, giving [1,2].
3. Neither length-three range has matching ends.
4. At length four a matches a and bb is marked. Add [0,3] and return all six pairs.`,pythonWalkthrough:`1. On abba the four single letters give [0,0], [1,1], [2,2], [3,3].
2. At length two only bb matches, giving [1,2].
3. Neither length-three range has matching ends.
4. At length four a matches a and bb is marked. Add [0,3] and return all six pairs.`,explanation:"The relation depends on a range two letters shorter. Filling by length guarantees that answer exists when the outer letters match.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"Number of letters in the word."},example:`text = "abba"
Output = [[0, 0], [1, 1], [2, 2], [3, 3], [1, 2], [0, 3]]`}],t=[{args:["abba"],want:[[0,0],[1,1],[2,2],[3,3],[1,2],[0,3]]},{args:["a"],want:[[0,0]]},{args:[""],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
