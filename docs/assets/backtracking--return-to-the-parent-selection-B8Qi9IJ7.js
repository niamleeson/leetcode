const e=`Given a selection and two choices, first explore the branch that takes both in order. Record a copy after each take and each undo. Return the four recorded selections.

**Examples**

\`\`\`text
path = []
first = 1
second = 2
Output = [[1], [1, 2], [1], []]
\`\`\`

\`\`\`text
path = [4]
first = 5
second = 6
Output = [[4, 5], [4, 5, 6], [4, 5], [4]]
\`\`\``,n=[{title:"Return to the parent selection",intuition:"After a nested visit finishes, removing its last decision returns control to exactly the path that called it.",approach:"Use one working path and save a separate snapshot after each take and undo. Undo the deeper choice first.",hints:["Undo the inner choice before undoing the outer one."],code:`function solve(path, first, second) {
    const record = [];
    path.push(first);
    record.push(path.slice());
    path.push(second);
    record.push(path.slice());
    path.pop();
    record.push(path.slice());
    path.pop();
    record.push(path.slice());
    return record;
}`,pythonCode:`def solve(path, first, second):
    record = []
    path.append(first)
    record.append(path.copy())
    path.append(second)
    record.append(path.copy())
    path.pop()
    record.append(path.copy())
    path.pop()
    record.append(path.copy())
    return record`,englishPseudocode:{javascript:`FUNCTION return to the parent selection
    Begin a list of snapshots
    Take the first choice and record the path
    Take the second choice and record the child path
    Undo the second choice and record the parent again
    Undo the first choice and record the original path
    Return the snapshots`,python:`FUNCTION return to the parent selection
    Begin a list of snapshots
    Take the first choice and record the path
    Take the second choice and record the child path
    Undo the second choice and record the parent again
    Undo the first choice and record the original path
    Return the snapshots`},walkthrough:`Begin with [] and take 1. Record [1].
Take 2 under that branch. Record [1, 2].
Undo 2 and record [1]. Undo 1 and record [].
Return [[1], [1, 2], [1], []].`,pythonWalkthrough:`Begin with [] and take 1. Record [1].
Take 2 under that branch. Record [1, 2].
Undo 2 and record [1]. Undo 1 and record [].
Return [[1], [1, 2], [1], []].`,explanation:"Copies freeze each moment. Reusing a single list reference would make every snapshot show the final state.",timeComplexity:"O(P + 1)",spaceComplexity:"O(P + 1)",variables:{P:"Number of entries originally in the path. Space includes the four snapshots."},example:`path = []
first = 1
second = 2
Output = [[1], [1, 2], [1], []]`}],t=[{args:[[],1,2],want:[[1],[1,2],[1],[]]},{args:[[4],5,6],want:[[4,5],[4,5,6],[4,5],[4]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
