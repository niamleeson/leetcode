const e=`Given the original vote list and one proposed candidate, return whether it actually occurs strictly more than one third of the time.

**Examples**

\`\`\`text
votes = [1, 2, 3, 2, 1, 3]
candidate = 2
Output = false
\`\`\`

\`\`\`text
votes = [4, 4, 1, 2]
candidate = 4
Output = true
\`\`\``,t=[{title:"Verify a surviving majority candidate",intuition:"Candidate selection can leave a survivor even when nobody exceeds the threshold.",approach:"Count actual occurrences and use a strict comparison with one third of the original length.",hints:["Use the original votes for this check."],code:`function solve(votes, candidate) {
    let count = 0;
    for (const vote of votes) {
        if (vote === candidate) {
            count += 1;
        }
    }
    return 3 * count > votes.length;
}`,pythonCode:`def solve(votes, candidate):
    count = 0
    for vote in votes:
        if vote == candidate:
            count += 1
    return 3*count > len(votes)`,englishPseudocode:{javascript:`FUNCTION check a possible winner
    Count the candidate’s votes in the original list
    Return whether three times that count exceeds the total number of votes`,python:`FUNCTION check a possible winner
    Count the candidate’s votes in the original list
    Return whether three times that count exceeds the total number of votes`},walkthrough:`1. Candidate 2 appears twice in [1,2,3,2,1,3].
2. Twice is exactly one third of six, so it does not clear the threshold.
3. Return false.`,pythonWalkthrough:`1. Candidate 2 appears twice in [1,2,3,2,1,3].
2. Twice is exactly one third of six, so it does not clear the threshold.
3. Return false.`,explanation:"A positive cancellation balance nominates a candidate. Its final frequency decides whether the answer may include it.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of original votes."},example:`votes = [1, 2, 3, 2, 1, 3]
candidate = 2
Output = false`}],n=[{args:[[1,2,3,2,1,3],2],want:!1},{args:[[4,4,1,2],4],want:!0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
