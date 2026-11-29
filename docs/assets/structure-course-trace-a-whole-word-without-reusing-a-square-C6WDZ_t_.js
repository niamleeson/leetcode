const e=`A rectangular board contains lowercase single-character strings. Return whether word can be traced by orthogonal moves, using each square at most once. The empty word always qualifies.

**Examples**

\`\`\`text
board = [["a", "b"], ["c", "d"]]
word = "abd"
Output = true
\`\`\`

\`\`\`text
board = [["a"]]
word = "aa"
Output = false
\`\`\``,r=[{title:"Trace a whole word without reusing a square",intuition:"A square is unavailable only on the current branch. A different route may need the same square.",approach:"Carry the next letter index and a set of positions used on the active path.",hints:["Would one global seen set let you try all legal starting choices?"],code:`function solve(board, word) {
    if (!word.length) return true;
    const used = new Set();
    function visit(r, c, i) {
        if (r < 0 || r >= board.length || c < 0 || c >= board[r].length) return false;
        const key = r * board[r].length + c;
        if (used.has(key) || board[r][c] !== word[i]) return false;
        if (i + 1 === word.length) return true;
        used.add(key);
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            if (visit(r + dy, c + dx, i + 1)) {
                used.delete(key);
                return true;
            }
        }
        used.delete(key);
        return false;
    }
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
            if (visit(r, c, 0)) return true;
        }
    }
    return false;
}`,pythonCode:`def solve(board, word):
    if not word:
        return True
    used = set()
    def visit(r, c, i):
        if not (0 <= r < len(board) and 0 <= c < len(board[r])):
            return False
        if (r, c) in used or board[r][c] != word[i]:
            return False
        if i + 1 == len(word):
            return True
        used.add((r, c))
        for dy, dx in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            if visit(r + dy, c + dx, i + 1):
                used.remove((r, c))
                return True
        used.remove((r, c))
        return False
    return any(visit(r, c, 0) for r, row in enumerate(board) for c in range(len(row)))`,englishPseudocode:{javascript:`FUNCTION trace a whole word without reusing a square
    Accept an empty word
    FUNCTION try a square for the current letter:
        Reject an absent, used, or mismatched square
        Accept when this square matches the final letter
        Reserve the square and try each neighboring continuation
        Release the square and report whether any continuation succeeded
    Try every starting square until one route succeeds`,python:`FUNCTION trace a whole word without reusing a square
    Accept an empty word
    FUNCTION try a square for the current letter:
        Reject an absent, used, or mismatched square
        Accept when this square matches the final letter
        Reserve the square and try each neighboring continuation
        Release the square and report whether any continuation succeeded
    Try every starting square until one route succeeds`},walkthrough:'On [["a", "b"], ["c", "d"]], seek "abd". Start at a. Down gives c, which cannot supply b. The right neighbor b matches. From b move down to d, the last letter. Return true.',pythonWalkthrough:'On [["a", "b"], ["c", "d"]], seek "abd". Start at a. Down gives c, which cannot supply b. The right neighbor b matches. From b move down to d, the last letter. Return true.',explanation:"Every accepted branch spells the complete word in legal order; every legal route survives its prefix checks.",timeComplexity:"O(R + R * C * 4^L)",spaceComplexity:"O(L + 1)",variables:{R:"number of rows",C:"number of columns",L:"number of letters in the word"},example:`board = [["a", "b"], ["c", "d"]]
word = "abd"
Output = true`}],n=[{args:[[["a","b"],["c","d"]],"abd"],want:!0},{args:[[["a"]],"aa"],want:!1}],t={descriptionMarkdown:e,solutions:r,cases:n};export{n as cases,t as default,e as descriptionMarkdown,r as solutions};
