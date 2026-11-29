const n=`The three entries of counts hold the current numbers of designs A, B, C. Remove one occurrence of the supplied design, which is present. Return how many different designs remain.

**Examples**

\`\`\`text
counts = [2, 1, 1]
design = "A"
Output = 3
\`\`\`

\`\`\`text
counts = [1, 1, 0]
design = "B"
Output = 1
\`\`\``,e=[{title:"Count live designs after one removal",intuition:"A design disappears only when its last remaining copy leaves.",approach:"Subtract the outgoing copy from its design count. Count the bins that remain positive.",hints:["Can removing A eliminate design A when there are two copies?"],code:`function solve(counts, design) {
    const remaining = counts.slice();
    remaining['ABC'.indexOf(design)]--;
    return remaining.filter(count => count > 0).length;
}`,pythonCode:`def solve(counts, design):
    remaining = counts.copy()
    remaining['ABC'.index(design)] -= 1
    return sum(count > 0 for count in remaining)`,englishPseudocode:{javascript:`FUNCTION count live designs after one removal
    Copy the counts and remove one copy of the outgoing design
    Count the designs that still have at least one copy
    Return that count`,python:`FUNCTION count live designs after one removal
    Copy the counts and remove one copy of the outgoing design
    Count the designs that still have at least one copy
    Return that count`},walkthrough:`1. From [2, 1, 1], remove one A to get [1, 1, 1].
2. All three designs remain.
3. Return 3.`,pythonWalkthrough:`1. From [2, 1, 1], remove one A to get [1, 1, 1].
2. All three designs remain.
3. Return 3.`,explanation:"The window can shrink beyond a removed design while it still has another copy inside.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`counts = [2, 1, 1]
design = "A"
Output = 3`}],t=[{args:[[2,1,1],"A"],want:3},{args:[[1,1,0],"B"],want:1},{args:[[0,0,1],"C"],want:0}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
