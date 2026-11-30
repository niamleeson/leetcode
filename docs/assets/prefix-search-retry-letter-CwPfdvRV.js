const e=`A search has matched the first matched letters of pattern. For the next text letter, return how many letters match after processing this one letter. The correct prefix table is supplied and 0 ≤ matched < len(pattern).

**Examples**

\`\`\`text
pattern = "ababac"
table = [0, 0, 1, 2, 3, 0]
matched = 5
letter = "b"
Output = 4
\`\`\`

\`\`\`text
pattern = "ababac"
table = [0, 0, 1, 2, 3, 0]
matched = 5
letter = "x"
Output = 0
\`\`\``,t=[{title:"Keep the text letter while the prefix gets shorter",intuition:"When a longer prefix fails, its ending may already match a shorter prefix. The next comparison still concerns the same text letter.",hints:["After a mismatch at length five, why is the fallback stored at table[4]?"],approach:"Replace the matched length with its longest shorter border until the letter fits or there is no border left. If it fits, extend once.",code:`function solve(pattern, table, matched, letter) {
    while (matched > 0 && pattern[matched] !== letter) {
        matched = table[matched - 1];
    }
    if (pattern[matched] === letter) matched += 1;
    return matched;
}`,pythonCode:`def solve(pattern, table, matched, letter):
    while matched > 0 and pattern[matched] != letter:
        matched = table[matched - 1]
    if pattern[matched] == letter:
        matched += 1
    return matched`,englishPseudocode:{javascript:`FUNCTION absorb one text letter
    While the current candidate disagrees and has a shorter fallback:
        Keep its longest reusable ending and retry the same letter
    If the letter extends the remaining candidate, count it
    Return the new matched length`,python:`FUNCTION absorb one text letter
    While the current candidate disagrees and has a shorter fallback:
        Keep its longest reusable ending and retry the same letter
    If the letter extends the remaining candidate, count it
    Return the new matched length`},walkthrough:"Pattern ababac, matched prefix ababa, incoming b. The next expected letter c disagrees. The table at position 4 gives length 3, meaning the ending aba already matches the beginning. The next expected letter at position 3 is b; it matches. Return 4. No new text letter was read during fallback.",pythonWalkthrough:"Pattern ababac, matched prefix ababa, incoming b. The next expected letter c disagrees. The table at position 4 gives length 3, meaning the ending aba already matches the beginning. The next expected letter at position 3 is b; it matches. Return 4. No new text letter was read during fallback.",explanation:"Each fallback strictly decreases the candidate length. Scanning an entire text amortizes this work, but a single incoming letter can cause several fallbacks.",timeComplexity:"O(M)",spaceComplexity:"O(1)",variables:{M:"number of letters in the pattern"},example:`pattern = "ababac"
table = [0, 0, 1, 2, 3, 0]
matched = 5
letter = "b"
Output = 4`}],a=[{args:["ababac",[0,0,1,2,3,0],5,"b"],want:4},{args:["ababac",[0,0,1,2,3,0],5,"x"],want:0},{args:["aaa",[0,1,2],2,"a"],want:3}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
