const e=`Courses have IDs zero through N minus one and direct dependencies form an acyclic graph. Given outgoing dependent lists and correct initial incoming counts, return a valid course order. Start with zero-count courses in ascending order. Append newly ready courses in the order their edges are supplied.

**Examples**

\`\`\`text
out = [[1, 2], [3], [3], []]
counts = [0, 1, 1, 2]
Output = [0, 1, 2, 3]
\`\`\`

\`\`\`text
out = [[1], [], []]
counts = [0, 1, 0]
Output = [0, 2, 1]
\`\`\``,n=[{title:"Repeat the ready-course decision",intuition:"Completing one course removes exactly one outstanding prerequisite from each dependent. A queue preserves the order in which they become ready.",hints:["When does a dependent join the ready list?"],approach:"Seed the list with ready courses, then process it from the front and append each newly unlocked course.",explanation:"Every appended course is already eligible. The acyclic input guarantees all courses eventually appear.",code:`function solve(out, counts) {
    const left = counts.slice();
    const order = [];
    for (let i = 0; i < left.length; i++) {
        if (left[i] === 0) order.push(i);
    }
    for (let head = 0; head < order.length; head++) {
        const course = order[head];
        for (const next of out[course]) {
            left[next]--;
            if (left[next] === 0) order.push(next);
        }
    }
    return order;
}`,pythonCode:`def solve(out, counts):
    left = counts.copy()
    order = [i for i, total in enumerate(left) if total == 0]
    head = 0
    while head < len(order):
        course = order[head]
        head += 1
        for nxt in out[course]:
            left[nxt] -= 1
            if left[nxt] == 0:
                order.append(nxt)
    return order`,englishPseudocode:{javascript:`FUNCTION repeat the ready-course decision
    Copy the unmet counts and list all courses already ready.
    While a ready course has not yet been processed:
        Complete the next queued course.
        For every dependent:
            Remove this completed prerequisite.
            If no prerequisites remain, append that course.
    Return the completion order.`,python:`FUNCTION repeat the ready-course decision
    Copy the unmet counts and list all courses already ready.
    While a ready course has not yet been processed:
        Complete the next queued course.
        For every dependent:
            Remove this completed prerequisite.
            If no prerequisites remain, append that course.
    Return the completion order.`},walkthrough:`Start with course 0. Counts are [0, 1, 1, 2].
Complete 0. Course 1 and then course 2 fall to zero. Queue [1, 2].
Complete 1. Course 3 still needs one prerequisite.
Complete 2. Course 3 reaches zero and joins the queue.
Complete 3. Return [0, 1, 2, 3].`,pythonWalkthrough:`Start with course 0. Counts are [0, 1, 1, 2].
Complete 0. Course 1 and then course 2 fall to zero. Queue [1, 2].
Complete 1. Course 3 still needs one prerequisite.
Complete 2. Course 3 reaches zero and joins the queue.
Complete 3. Return [0, 1, 2, 3].`,timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"Number of courses.",E:"Number of direct prerequisite edges."},example:`out = [[1, 2], [3], [3], []]
counts = [0, 1, 1, 2]
Output = [0, 1, 2, 3]`}],t=[{args:[[[1,2],[3],[3],[]],[0,1,1,2]],want:[0,1,2,3]},{args:[[[1],[],[]],[0,1,0]],want:[0,2,1]},{args:[[],[]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
