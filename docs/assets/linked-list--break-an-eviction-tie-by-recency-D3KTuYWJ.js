const e=`keys is ordered oldest to newest, with positive frequency counts in a parallel list. Return the least frequently used key, breaking ties in favor of the oldest. The input is nonempty.

**Examples**

\`\`\`text
keys = ["A", "B", "C"]
counts = [3, 1, 1]
Output = "B"
\`\`\`

\`\`\`text
keys = ["Q"]
counts = [5]
Output = "Q"
\`\`\``,n=[{title:"Break an eviction tie by recency",intuition:"Reading keys oldest first already resolves ties among equally frequent keys.",approach:"Scan for the strict minimum frequency while preserving recency order on ties.",hints:["Should a tie ever replace an older candidate?"],code:`function solve(keys, counts) {
    let best = 0;
    for (let i = 1; i < keys.length; i++) {
        if (counts[i] < counts[best]) {
            best = i;
        }
    }
    return keys[best];
}`,pythonCode:`def solve(keys, counts):
    best = 0
    for i in range(1,len(keys)):
        if counts[i] < counts[best]:
            best = i
    return keys[best]`,englishPseudocode:{javascript:`FUNCTION choose a frequency-based eviction
    Start with the oldest key as candidate
    Scan keys from older to newer
    Replace the candidate only when a lower frequency appears
    Return its key`,python:`FUNCTION choose a frequency-based eviction
    Start with the oldest key as candidate
    Scan keys from older to newer
    Replace the candidate only when a lower frequency appears
    Return its key`},walkthrough:`1. For keys [A,B,C] and frequencies [3,1,1], A begins as candidate.
2. B wins with frequency 1. C ties but is younger.
3. Evict B.`,pythonWalkthrough:`1. For keys [A,B,C] and frequencies [3,1,1], A begins as candidate.
2. B wins with frequency 1. C ties but is younger.
3. Evict B.`,explanation:"A full LFU cache organizes keys by frequency and keeps recency order inside each frequency group.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`keys = ["A", "B", "C"]
counts = [3, 1, 1]
Output = "B"`}],t=[{args:[["A","B","C"],[3,1,1]],want:"B"},{args:[["Q"],[5]],want:"Q"}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
