const t="Given a list of integers, return the running total at every boundary, including zero before the first entry.\n\n**Examples**\n\n```text\nvalues = [3, -1, 4]\nOutput = [0, 3, 2, 6]\n```\n\n```text\nvalues = []\nOutput = [0]\n```",e=[{title:"Store the tally at each boundary",intuition:"The next boundary includes exactly one more item than the preceding boundary.",hints:["What total belongs before any values have been read?"],approach:"Start with the empty total and append a new total after each value.",explanation:"Subtracting any two saved boundaries later isolates the entries between them.",code:`function solve(values) {
    const sums = [0];
    for (const x of values) {
        sums.push(sums[sums.length - 1] + x);
    }
    return sums;
}`,pythonCode:`def solve(values):
    sums = [0]
    for x in values:
        sums.append(sums[-1] + x)
    return sums`,englishPseudocode:{javascript:`FUNCTION store the tally at each boundary
    Record zero for the boundary before the first entry.
    For each entry:
        Add it to the most recent tally and record the new total.
    Return the boundary totals.`,python:`FUNCTION store the tally at each boundary
    Record zero for the boundary before the first entry.
    For each entry:
        Add it to the most recent tally and record the new total.
    Return the boundary totals.`},walkthrough:`Start with [0].
Add 3 to get 3. Add -1 to get 2. Add 4 to get 6.
Return [0, 3, 2, 6].`,pythonWalkthrough:`Start with [0].
Add 3 to get 3. Add -1 to get 2. Add 4 to get 6.
Return [0, 3, 2, 6].`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of supplied entries."},example:`values = [3, -1, 4]
Output = [0, 3, 2, 6]`}],n=[{args:[[3,-1,4]],want:[0,3,2,6]},{args:[[]],want:[0]},{args:[[0]],want:[0,0]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
