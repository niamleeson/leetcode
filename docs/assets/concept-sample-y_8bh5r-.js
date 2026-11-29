const e=`Keep one uniformly sampled ticket ID from a nonempty stream. The first ticket is kept automatically. For later ticket number k (counting from one), draws supplies an independent fair integer from 0 through k minus 1. Return the selected ID for these supplied draws.

**Examples**

\`\`\`text
tickets = ["A", "B", "C"]
draws = [0, 2]
Output = "B"
\`\`\`

\`\`\`text
tickets = ["A"]
draws = []
Output = "A"
\`\`\``,t=[{title:"Keep one sample as tickets arrive",intuition:"Giving the new ticket one chance in k leaves each earlier ticket the same final chance.",approach:"Start with the first ticket. For each incoming ticket, replace the current sample only on its designated outcome.",hints:["When the draw misses, is a new sample needed?"],code:`function solve(tickets, draws) {
    let kept = tickets[0];
    for (let i = 1; i < tickets.length; i++) {
        if (draws[i - 1] === 0) kept = tickets[i];
    }
    return kept;
}`,pythonCode:`def solve(tickets, draws):
    kept = tickets[0]
    for i in range(1, len(tickets)):
        if draws[i - 1] == 0:
            kept = tickets[i]
    return kept`,englishPseudocode:{javascript:`FUNCTION keep one sample as tickets arrive
    Keep the first ticket
    For each later ticket, read its supplied fair draw:
        If it wins the single replacement outcome, keep this ticket instead
    Return the last ticket kept`,python:`FUNCTION keep one sample as tickets arrive
    Keep the first ticket
    For each later ticket, read its supplied fair draw:
        If it wins the single replacement outcome, keep this ticket instead
    Return the last ticket kept`},walkthrough:`Begin with ticket A. For B the draw is 0 out of {0, 1}, so B replaces A.
For C the draw is 2 out of {0, 1, 2}, so keep B.
Return B.`,pythonWalkthrough:`Begin with ticket A. For B the draw is 0 out of {0, 1}, so B replaces A.
For C the draw is 2 out of {0, 1, 2}, so keep B.
Return B.`,explanation:"At arrival k, each prior ticket survives with probability (k minus one) divided by k. Multiplying that by its earlier chance leaves one chance in k, the same as the newcomer.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of tickets"},example:`tickets = ["A", "B", "C"]
draws = [0, 2]
Output = "B"`}],i=[{args:[["A","B","C"],[0,2]],want:"B"},{args:[["A"],[]],want:"A"},{args:[["A","B","C"],[1,0]],want:"C"}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
