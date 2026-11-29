const e='Return the longest shared prefix of a nonempty list of lowercase ASCII words. Empty words are allowed.\n\n**Examples**\n\n```text\nwords = ["cap", "cat", "cab"]\nOutput = "ca"\n```\n\n```text\nwords = ["", "abc"]\nOutput = ""\n```',r=[{title:"Find a shared starting word",intuition:"Every word must have the same letter in a column before that column can extend the shared prefix.",approach:"Use the first word as the candidate and stop at the first column where another word ends or differs.",hints:["Once one column fails, can any longer prefix work?"],code:`function solve(words) {
    const first = words[0];
    for (let i = 0; i < first.length; i++) {
        for (const word of words) {
            if (word[i] !== first[i]) return first.slice(0, i);
        }
    }
    return first;
}`,pythonCode:`def solve(words):
    first = words[0]
    for i, letter in enumerate(first):
        for word in words:
            if i >= len(word) or word[i] != letter:
                return first[:i]
    return first`,englishPseudocode:{javascript:`FUNCTION find a shared starting word
    Use the first word as a reference
    For each letter position in the reference:
        For every word:
            If it ends early or has a different letter here:
                Return all reference letters before this position
    Return the entire reference word`,python:`FUNCTION find a shared starting word
    Use the first word as a reference
    For each letter position in the reference:
        For every word:
            If it ends early or has a different letter here:
                Return all reference letters before this position
    Return the entire reference word`},walkthrough:`1. For ['cap', 'cat', 'cab'], column 0 has c in all three words.
2. Column 1 has a in every word.
3. At column 2 the second word has t instead of p.
4. Return 'ca'.`,pythonWalkthrough:`1. For ['cap', 'cat', 'cab'], column 0 has c in all three words.
2. Column 1 has a in every word.
3. At column 2 the second word has t instead of p.
4. Return 'ca'.`,explanation:"An early-ending word sets an upper bound on the shared length.",timeComplexity:"O(N × L)",spaceComplexity:"O(L)",variables:{N:"number of words",L:"length of the first word; the returned prefix may contain up to L letters"},example:`words = ["cap", "cat", "cab"]
Output = "ca"`}],n=[{args:[["cap","cat","cab"]],want:"ca"},{args:[["","abc"]],want:""},{args:[["car","cart"]],want:"car"}],t={descriptionMarkdown:e,solutions:r,cases:n};export{n as cases,t as default,e as descriptionMarkdown,r as solutions};
