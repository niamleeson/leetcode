const e=`Each line lists customers’ arrival times in nondecreasing order. Serve the earliest front until both lines empty. On a tie serve line 2 first. Return the line numbers in service order.

**Examples**

\`\`\`text
first = [1, 3]
second = [1, 2]
Output = [2, 1, 2, 1]
\`\`\`

\`\`\`text
first = []
second = []
Output = []
\`\`\``,n=[{args:[[1,3],[1,2]],want:[2,1,2,1]},{args:[[],[]],want:[]}],t=[{title:"Serve two complete arrival lines",intuition:"The next arrival from each line is visible at its front. Serving it reveals the following candidate from just that line.",approach:"Place a front marker at the start of each line. While either line has customers. Return the line numbers in service order.",hints:["Which customer becomes eligible when one front is served?"],code:`function solve(first, second) {
    let i = 0;
    let j = 0;
    let served = [];
    while (((i < first.length) || (j < second.length))) {
        if (((j === second.length) || ((i < first.length) && (first[i] < second[j])))) {
            served.push(1);
            i += 1;
        } else {
            served.push(2);
            j += 1;
        }
    }
    return served;
}`,pythonCode:`def solve(first, second):
    i = 0
    j = 0
    served = []
    while i < len(first) or j < len(second):
        if j == len(second) or (i < len(first) and first[i] < second[j]):
            served.append(1)
            i += 1
        else:
            served.append(2)
            j += 1
    return served`,englishPseudocode:{javascript:`FUNCTION serve two complete arrival lines
    Place a front marker at the start of each line
    While either line has customers:
        If line two is empty or line one has the earlier front, serve line one and advance its marker
        Otherwise serve line two and advance only its marker
    Return the line numbers in service order`,python:`FUNCTION serve two complete arrival lines
    Place a front marker at the start of each line
    While either line has customers:
        If line two is empty or line one has the earlier front, serve line one and advance its marker
        Otherwise serve line two and advance only its marker
    Return the line numbers in service order`},walkthrough:`1. The lines are [1,3] and [1,2]. The fronts tie at 1 so serve line 2.
2. Now 1 from line 1 is earlier than 2. Serve line 1, then line 2 for its 2.
3. Only the 3 remains. Return [2,1,2,1].`,pythonWalkthrough:`1. The lines are [1,3] and [1,2]. The fronts tie at 1 so serve line 2.
2. Now 1 from line 1 is earlier than 2. Serve line 1, then line 2 for its 2.
3. Only the 3 remains. Return [2,1,2,1].`,explanation:"With each line already ordered by arrival, a later customer in it never needs to be inspected ahead of its front.",timeComplexity:"O(N + M)",spaceComplexity:"O(N + M)",variables:{N:"customers in line one",M:"customers in line two; space includes the output"},example:`first = [1, 3]
second = [1, 2]
Output = [2, 1, 2, 1]`}],r={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
