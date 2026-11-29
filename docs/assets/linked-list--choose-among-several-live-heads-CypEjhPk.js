const e="Each list exposes its smallest remaining value or null when empty. Return the index of the smallest live head, preferring the earlier list on ties. Return -1 if all lists are empty.\n\n**Examples**\n\n```text\nheads = [null, 4, 2, 2]\nOutput = 2\n```\n\n```text\nheads = [null]\nOutput = -1\n```",t=[{title:"Choose among several live heads",intuition:"The global minimum unused value must be exposed at one of the heads.",approach:"Scan the current heads and keep the smallest live candidate.",hints:["Only the chosen list will need its head refreshed."],code:`function solve(heads) {
    let best = -1;
    for (let i = 0; i < heads.length; i++) {
        if (heads[i] === null) {
            continue;
        }
        if (best === -1 || heads[i] < heads[best]) {
            best = i;
        }
    }
    return best;
}`,pythonCode:`def solve(heads):
    best = -1
    for i in range(len(heads)):
        if heads[i] is None:
            continue
        if best == -1 or heads[i] < heads[best]:
            best = i
    return best`,englishPseudocode:{javascript:`FUNCTION choose the next list to merge
    Start with no chosen head
    For each live head:
        If this is the first or smallest so far, remember its list
    Return the remembered list index`,python:`FUNCTION choose the next list to merge
    Start with no chosen head
    For each live head:
        If this is the first or smallest so far, remember its list
    Return the remembered list index`},walkthrough:`1. The heads [null,4,2,2] start with an exhausted list.
2. Choose list 1 for value 4, then list 2 for the smaller 2.
3. List 3 ties, so keep list 2. Return 2.`,pythonWalkthrough:`1. The heads [null,4,2,2] start with an exhausted list.
2. Choose list 1 for value 4, then list 2 for the smaller 2.
3. List 3 ties, so keep list 2. Return 2.`,explanation:"A heap can replace this scan when many sorted lists repeatedly compete to supply the next node.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Number of sorted lists."},example:`heads = [null, 4, 2, 2]
Output = 2`}],s=[{args:[[null,4,2,2]],want:2},{args:[[null]],want:-1}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
