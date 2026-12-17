const e='Write `solve(row, i)` for a row containing H (hamster), . (empty), or B (bucket placed earlier). Index i contains H. A scan from left to right has already fed every earlier hamster. Return "fed" if i already has an adjacent bucket, "right" if you should put one on the right, "left" if you should put one on the left, or "blocked" if neither is possible. Prefer right when both positions are free.\n\n**Examples**\n\n```text\nrow = ".H.H"\ni = 1\nOutput = "right"\n```\n\n```text\nrow = ".HH."\ni = 1\nOutput = "left"\n```',t=[{title:"Make the placement decision for one hamster",intuition:"Once earlier hamsters are covered, only the right-hand position can serve a second hamster still ahead. An existing bucket already pays for this hamster.",approach:"Check for a bucket on either side first. Otherwise prefer a free right cell, fall back to a free left cell, and report a blockage if both are unavailable.",hints:["Why check for existing food before placing anything?","Which choice can also feed a hamster two cells farther right?"],code:`function solve(row, i) {
    const left = i > 0 ? row[i - 1] : null;
    const right = i + 1 < row.length ? row[i + 1] : null;
    if (left === 'B' || right === 'B') return 'fed';
    if (right === '.') return 'right';
    if (left === '.') return 'left';
    return 'blocked';
}`,pythonCode:`def solve(row, i):
    left = row[i - 1] if i > 0 else None
    right = row[i + 1] if i + 1 < len(row) else None
    if left == 'B' or right == 'B':
        return 'fed'
    if right == '.':
        return 'right'
    if left == '.':
        return 'left'
    return 'blocked'`,englishPseudocode:{javascript:`FUNCTION make the placement decision for one hamster
    Look up the bounded left and right neighbors.
    If either already contains a bucket, return fed.
    Otherwise choose the right empty cell, then the left empty cell.
    If neither is available, report blocked.`,python:`FUNCTION make the placement decision for one hamster
    Look up the bounded left and right neighbors.
    If either already contains a bucket, return fed.
    Otherwise choose the right empty cell, then the left empty cell.
    If neither is available, report blocked.`},walkthrough:"In .H.H at i = 1, both neighbors are empty. Placing at 2 feeds the current hamster and the one at 3, so return right.",pythonWalkthrough:"In .H.H at i = 1, both neighbors are empty. Placing at 2 feeds the current hamster and the one at 3, so return right.",explanation:"Moving a proposed left placement to the available right cell still feeds the current hamster. Earlier hamsters already have coverage, and a hamster two positions ahead may also benefit.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = ".H.H"
i = 1
Output = "right"`}],n=[{args:[".H.H",1],want:"right"},{args:[".HH.",1],want:"left"},{args:["HBH",2],want:"fed"},{args:["H",0],want:"blocked"},{args:["H.",0],want:"right"},{args:[".H",1],want:"left"},{args:["..HB",2],want:"fed"}],r={question:"In HBH., why would placing another bucket to the right of the second H waste a bucket?",answer:"B at index 1 already feeds the hamster at index 2. The scan can move on without a placement."},a={descriptionMarkdown:e,solutions:t,cases:n,designCheck:r};export{n as cases,a as default,e as descriptionMarkdown,r as designCheck,t as solutions};
