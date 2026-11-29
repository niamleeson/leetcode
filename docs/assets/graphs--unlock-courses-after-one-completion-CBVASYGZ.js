const e=`When a course finishes it removes one prerequisite from each distinct dependent. Given current incoming counts and those dependent course IDs, return newly ready IDs in dependent order. Each dependent has positive count.

**Examples**

\`\`\`text
incoming = [0, 1, 2, 1]
dependents = [1, 2, 3]
Output = [1, 3]
\`\`\`

\`\`\`text
incoming = [0, 2]
dependents = [1]
Output = []
\`\`\``,n=[{title:"Unlock courses after one completion",intuition:"Only dependents with one outstanding prerequisite become ready on this completion.",approach:"Remove the finished prerequisite from each dependent and collect transitions to zero.",hints:["A count that falls from two to one has how many prerequisites left?"],code:`function solve(incoming, dependents) {
    const ready = [];
    for (const course of dependents) {
        incoming[course]--;
        if (incoming[course] === 0) ready.push(course);
    }
    return ready;
}`,pythonCode:`def solve(incoming, dependents):
    ready = []
    for course in dependents:
        incoming[course] -= 1
        if incoming[course] == 0:
            ready.append(course)
    return ready`,englishPseudocode:{javascript:`FUNCTION unlock courses after one completion
    For each dependent course:
        Reduce its outstanding prerequisite count by one
        Add it to the ready list if its new count is zero
    Return the newly ready courses`,python:`FUNCTION unlock courses after one completion
    For each dependent course:
        Reduce its outstanding prerequisite count by one
        Add it to the ready list if its new count is zero
    Return the newly ready courses`},walkthrough:`Counts [0,1,2,1], dependents [1,2,3].
Counts change to 0,1,0 for those courses.
Return [1,3].`,pythonWalkthrough:`Counts [0,1,2,1], dependents [1,2,3].
Counts change to 0,1,0 for those courses.
Return [1,3].`,explanation:"Repeatedly scheduling ready courses yields an ordering. If courses remain when the ready queue empties, a prerequisite cycle prevents completion.",timeComplexity:"O(D)",spaceComplexity:"O(D)",variables:{D:"number of dependents"},example:`incoming = [0, 1, 2, 1]
dependents = [1, 2, 3]
Output = [1, 3]`}],t=[{args:[[0,1,2,1],[1,2,3]],want:[1,3]},{args:[[0,2],[1]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
