const e="A nonempty list of integers contains a value that appears strictly more than half the time. Find it by maintaining one candidate and a vote balance.\n\n**Examples**\n\n```text\nvotes = [1, 2, 2]\nOutput = 2\n```\n\n```text\nvotes = [7]\nOutput = 7\n```",n=[{title:"Keep a majority candidate after cancellations",intuition:"Canceling two different votes cannot remove the majority’s advantage over all other votes together.",approach:"A zero balance lets the next vote become candidate. Matching votes increase the balance and differing votes decrease it.",hints:["What should happen when the previous candidate has no votes left?"],code:`function solve(votes) {
    let candidate;
    let balance = 0;
    for (const vote of votes) {
        if (balance === 0) candidate = vote;
        if (vote === candidate) balance++;
        else balance--;
    }
    return candidate;
}`,pythonCode:`def solve(votes):
    candidate = None
    balance = 0
    for vote in votes:
        if balance == 0:
            candidate = vote
        if vote == candidate:
            balance += 1
        else:
            balance -= 1
    return candidate`,englishPseudocode:{javascript:`FUNCTION keep a majority candidate after cancellations
    Start with no surviving votes
    For each vote:
        If no votes survive, make this vote the new candidate
        Add one for a match or cancel one for a disagreement
    Return the surviving candidate`,python:`FUNCTION keep a majority candidate after cancellations
    Start with no surviving votes
    For each vote:
        If no votes survive, make this vote the new candidate
        Add one for a match or cancel one for a disagreement
    Return the surviving candidate`},walkthrough:`1. For [1, 2, 2], choose 1 and set its balance to 1.
2. Vote 2 cancels it, leaving zero.
3. The final 2 becomes candidate and raises the balance to 1.
4. Return 2.`,pythonWalkthrough:`1. For [1, 2, 2], choose 1 and set its balance to 1.
2. Vote 2 cancels it, leaving zero.
3. The final 2 becomes candidate and raises the balance to 1.
4. Return 2.`,explanation:"A strict majority is guaranteed in this exercise, so the surviving candidate is the answer.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of votes"},example:`votes = [1, 2, 2]
Output = 2`}],t=[{args:[[1,2,2]],want:2},{args:[[7]],want:7},{args:[[3,2,3,2,3]],want:3}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
