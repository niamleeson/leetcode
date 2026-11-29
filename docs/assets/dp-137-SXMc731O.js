const n=`For “aaaa” with {a, aa}, record one successful next boundary and follow the saved boundaries to return actual words.

Use distinct nonempty dictionary words in supplied order. Return one list of words or null (None in Python) if no split exists.

**Examples**

\`\`\`text
text = "aaaa"
words = ["a", "aa"]
Output = ["a", "a", "a", "a"]
\`\`\`

\`\`\`text
text = "aab"
words = ["aa", "b"]
Output = ["aa", "b"]
\`\`\`

\`\`\`text
text = "abc"
words = ["ab"]
Output = null
\`\`\``,t=[{title:"Return a valid split",intuition:"Save a next boundary only if a dictionary word reaches a suffix that can finish. Following these boundaries recovers a complete split. Prefer the first successful word in dictionary order.",approach:"Solve start boundaries backward so each possible end is already classified. Save a successful next boundary and walk the resulting links.",hints:["Which word ends at a suffix already known to be solvable?"],code:`function solve(text, words) {
    let n = text.length;
    let ends = Array(n + 1).fill(-1);
    ends[n] = n;
    for (let start = n - 1; start > -1; start--) {
        for (const word of words) {
            let end = start + word.length;
            if (text.startsWith(word, start) && ends[end] !== -1) {
                ends[start] = end;
                break;
            }
        }
    }
    if (ends[0] === -1) {
        return null;
    }
    let pieces = [];
    let start = 0;
    while (start < n) {
        let end = ends[start];
        pieces.push(text.slice(start, end));
        start = end;
    }
    return pieces;
}`,pythonCode:`def solve(text, words):
    n = len(text)
    ends = [-1] * (n + 1)
    ends[n] = n
    for start in range(n - 1, -1, -1):
        for word in words:
            end = start + len(word)
            if text.startswith(word, start) and ends[end] != -1:
                ends[start] = end
                break
    if ends[0] == -1:
        return None
    pieces = []
    start = 0
    while start < n:
        end = ends[start]
        pieces.append(text[start:end])
        start = end
    return pieces`,englishPseudocode:{javascript:`FUNCTION return one complete word split
    Mark the empty suffix as finished
    Visit the possible start positions from right to left:
        Try dictionary words in order
        Save the first matching end whose suffix can finish
    If the first position cannot finish, return no split
    Follow the saved boundaries, collecting their words in order
    Return the collected split`,python:`FUNCTION return one complete word split
    Mark the empty suffix as finished
    Visit the possible start positions from right to left:
        Try dictionary words in order
        Save the first matching end whose suffix can finish
    If the first position cannot finish, return no split
    Follow the saved boundaries, collecting their words in order
    Return the collected split`},walkthrough:`1. For aaaa and words [a,aa], mark end 4 as reachable.
2. At 3 choose a ending at 4. At 2 choose a ending at 3.
3. At 1 choose a ending at 2. At 0 choose a ending at 1.
4. Follow 0→1→2→3→4 and return [a,a,a,a].`,pythonWalkthrough:`1. For aaaa and words [a,aa], mark end 4 as reachable.
2. At 3 choose a ending at 4. At 2 choose a ending at 3.
3. At 1 choose a ending at 2. At 0 choose a ending at 1.
4. Follow 0→1→2→3→4 and return [a,a,a,a].`,explanation:"The saved boundary is strictly later because the dictionary words are nonempty. Following successful links therefore reaches the end.",timeComplexity:"O(N × K × L)",spaceComplexity:"O(N)",variables:{N:"Length of the text.",K:"Number of distinct nonempty dictionary words.",L:"Maximum dictionary word length."},example:`text = "aaaa"
words = ["a", "aa"]
Output = ["a", "a", "a", "a"]`}],e=[{args:["aaaa",["a","aa"]],want:["a","a","a","a"]},{args:["aab",["aa","b"]],want:["aa","b"]},{args:["abc",["ab"]],want:null},{args:["",[]],want:[]}],a={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,a as default,n as descriptionMarkdown,t as solutions};
