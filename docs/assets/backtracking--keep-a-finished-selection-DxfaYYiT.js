const e=`Save a copy of a supplied selection, remove its last choice from the working selection, and return [saved, working]. Assume the selection contains at least one item.

For a first encounter with recursive calls, try [hand off one smaller number](#/algo-practice/dynamic-programming/hand-off-one-smaller-number). The [save, undo, and explore exercises](#/algo-practice/dynamic-programming/save-a-copy-of-a-route) show how a working path changes across calls.

**Examples**

\`\`\`text
path = [2, 4]
Output = [[2, 4], [2]]
\`\`\`

\`\`\`text
path = [7]
Output = [[7], []]
\`\`\``,n=[{title:"Keep a finished selection",intuition:"A finished answer must survive later edits to the working path.",approach:"Copy the working list before undoing the last choice. Return both lists so the effect is visible.",hints:["Which of the two lists will be changed?"],code:`function solve(path) {
    const working = [...path];
    const saved = [...working];
    working.pop();
    return [saved, working];
}`,pythonCode:`def solve(path):
    working = path.copy()
    saved = working.copy()
    working.pop()
    return [saved, working]`,englishPseudocode:{javascript:`FUNCTION keep a finished selection
    Copy the selection into a working path
    Save a separate copy as one finished answer
    Undo the latest working choice and return both lists`,python:`FUNCTION keep a finished selection
    Copy the selection into a working path
    Save a separate copy as one finished answer
    Undo the latest working choice and return both lists`},walkthrough:`Working [2,4] becomes the saved [2,4].
Removing the 4 from working leaves [2].
Return [[2,4],[2]].`,pythonWalkthrough:`Working [2,4] becomes the saved [2,4].
Removing the 4 from working leaves [2].
Return [[2,4],[2]].`,explanation:"A saved reference alone would show the removal in both lists.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of selected items"},example:`path = [2, 4]
Output = [[2, 4], [2]]`}],t=[{args:[[2,4]],want:[[2,4],[2]]},{args:[[7]],want:[[7],[]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
