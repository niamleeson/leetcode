const e='Write solve(s, words, k). Return true if the first k whole words together spell exactly s. You know in advance how many words to read. Use one position in s across all words and avoid joining strings. Assume nonempty lowercase English strings and 1 ≤ k ≤ the number of words.\n\n**Examples**\n\n```text\nsolve("sunday", ["sun","day","light"], 2)\nOutput = true\n```\n\n```text\nsolve("sunday", ["sun","day","light"], 1)\nOutput = false\n```',t={question:"If the first word matches all of s but k is 2, should you accept immediately?",answer:"You must consume exactly two words. The second word is nonempty and will overshoot. Conversely, after two successful matches there might still be target letters left. Check for equality only after all k words."},s=[{title:"Check a fixed number of words",code:`function solve(s, words, k) {
    let pos = 0;
    for (let i = 0; i < k; i++) {
        for (const letter of words[i]) {
            if (pos === s.length || s[pos] !== letter) return false;
            pos++;
        }
    }
    return pos === s.length;
}`,pythonCode:`def solve(s, words, k):
    pos = 0
    for i in range(k):
        for letter in words[i]:
            if pos == len(s) or s[pos] != letter:
                return False
            pos += 1
    return pos == len(s)`,englishPseudocode:{javascript:`FUNCTION test the first k words
    Start at position zero
    For each of the first k words
        For each letter
            Reject if the target has ended or the letter differs
            Advance the position
    Return whether all target letters were used`,python:`FUNCTION test the first k words
    Start at position zero
    For each of the first k words
        For each letter
            Reject if the target has ended or the letter differs
            Advance the position
    Return whether all target letters were used`},walkthrough:'With s = "sunday" and k = 2, match "sun" at positions 0 through 2. Keep pos = 3 for "day". After matching positions 3 through 5, pos = 6 equals the target length. Return true. For k = 1 the scan stops at 3, leaving "day" unread.',pythonWalkthrough:'With s = "sunday" and k = 2, match "sun" at positions 0 through 2. Keep pos = 3 for "day". After matching positions 3 through 5, pos = 6 equals the target length. Return true. For k = 1 the scan stops at 3, leaving "day" unread.',intuition:"The words change but the target stays the same. Carry the next unread position across word boundaries.",approach:"Read exactly k words. Reject a mismatch or an overrun immediately. After the final requested word, check for leftover letters.",hints:["Which variable must be initialized outside the outer loop?"],explanation:"You must consume exactly two words. The second word is nonempty and will overshoot. Conversely, after two successful matches there might still be target letters left. Check for equality only after all k words.",timeComplexity:"O(m)",spaceComplexity:"O(1) auxiliary space",variables:{m:"total letters in the first k words"}}],o=[{args:["sunday",["sun","day","light"],2],want:!0},{args:["sunday",["sun","day","light"],1],want:!1},{args:["sun",["sun","day"],2],want:!1},{args:["abab",["ab","ab"],2],want:!0},{args:["ac",["a","b"],2],want:!1}],n={descriptionMarkdown:e,designCheck:t,solutions:s,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as designCheck,s as solutions};
