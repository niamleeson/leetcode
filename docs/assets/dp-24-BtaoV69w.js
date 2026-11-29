const t=`Starting with an empty path, try move 1, undo it, then try move 2. The second branch should begin at [2].

**Examples**

\`\`\`text
path = []
first = 1
second = 2
Output = [2]
\`\`\`

\`\`\`text
path = [1]
first = 2
second = 1
Output = [1, 1]
\`\`\``,n=[{title:"Undo a choice",intuition:"Both choices branch from the same starting path. Removing the first choice restores that path for the second choice.",approach:"Add the first move, remove it, then add the alternative.",hints:["Which moves belong to the shared prefix?"],code:`function solve(path, first, second) {
    path.push(first);
    path.pop();
    path.push(second);
    return path;
}`,pythonCode:`def solve(path, first, second):
    path.append(first)
    path.pop()
    path.append(second)
    return path`,englishPseudocode:{javascript:`FUNCTION undo a choice
    Try the first move on the current path
    Undo it to restore the original prefix
    Try the second move and return that path`,python:`FUNCTION undo a choice
    Try the first move on the current path
    Undo it to restore the original prefix
    Try the second move and return that path`},walkthrough:`Start with [].
Try 1 to get [1].
Undo it to get [] again.
Try 2. Return [2].`,pythonWalkthrough:`Start with [].
Try 1 to get [1].
Undo it to get [] again.
Try 2. Return [2].`,explanation:"Undoing exactly one move makes the two trials siblings extending the same prefix.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`path = []
first = 1
second = 2
Output = [2]`}],e=[{args:[[],1,2],want:[2]},{args:[[1],2,1],want:[1,1]}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
