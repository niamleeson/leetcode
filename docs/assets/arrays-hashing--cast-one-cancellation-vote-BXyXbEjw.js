const e=`A voting scan has a candidate and a nonnegative balance. Process one new integer vote and return [candidate, balance]. When the balance is zero, begin with the new vote.

**Examples**

\`\`\`text
candidate = 5
balance = 2
vote = 7
Output = [5, 1]
\`\`\`

\`\`\`text
candidate = 5
balance = 0
vote = 7
Output = [7, 1]
\`\`\`

\`\`\`text
candidate = 7
balance = 1
vote = 7
Output = [7, 2]
\`\`\``,n=[{title:"Cast one cancellation vote",intuition:"A mismatched vote can cancel one saved occurrence of the current candidate.",approach:"If no votes remain, adopt the new vote with balance one. Return the updated candidate and balance.",hints:["Deal with a zero balance before comparing candidates."],code:`function solve(candidate, balance, vote) {
    if (balance === 0) {
        return [vote, 1];
    }
    if (vote === candidate) {
        return [candidate, balance + 1];
    }
    return [candidate, balance - 1];
}`,pythonCode:`def solve(candidate, balance, vote):
    if balance == 0:
        return [vote, 1]
    if vote == candidate:
        return [candidate, balance + 1]
    return [candidate, balance - 1]`,englishPseudocode:{javascript:`FUNCTION cast one cancellation vote
    If no votes remain, adopt the new vote with balance one
    If the vote agrees, keep one extra vote
    Otherwise cancel one saved vote
    Return the updated candidate and balance`,python:`FUNCTION cast one cancellation vote
    If no votes remain, adopt the new vote with balance one
    If the vote agrees, keep one extra vote
    Otherwise cancel one saved vote
    Return the updated candidate and balance`},walkthrough:`Candidate 5 has balance 2.
Vote 7 disagrees and cancels one saved 5.
Return [5, 1].`,pythonWalkthrough:`Candidate 5 has balance 2.
Vote 7 disagrees and cancels one saved 5.
Return [5, 1].`,explanation:"Removing pairs of different values preserves the existence of a strict majority when one is guaranteed.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`candidate = 5
balance = 2
vote = 7
Output = [5, 1]`}],a=[{args:[5,2,7],want:[5,1]},{args:[5,0,7],want:[7,1]},{args:[7,1,7],want:[7,2]}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
