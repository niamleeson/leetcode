const e="Return one [value, count] pair per maximal run of equal integers, in row order. Separate runs may have the same value.\n\n**Examples**\n\n```text\nreadings = [2, 2, 4, 2]\nOutput = [[2, 2], [4, 1], [2, 1]]\n```\n\n```text\nreadings = []\nOutput = []\n```",n=[{args:[[2,2,4,2]],want:[[2,2],[4,1],[2,1]]},{args:[[]],want:[]}],t=[{title:"Pack consecutive equal readings",intuition:"An unequal value begins a new run; an equal neighbor extends only the last run.",approach:"Begin with an empty list of runs. For each reading. Return the completed runs.",hints:["Which recorded count can the next reading change?"],code:`function solve(readings) {
    const runs = [];
    for (const value of readings) {
        const last = runs.at(-1);
        if (last && last[0] === value) last[1]++;
        else runs.push([value, 1]);
    }
    return runs;
}`,pythonCode:`def solve(readings):
    runs = []
    for value in readings:
        if runs and runs[-1][0] == value:
            runs[-1][1] += 1
        else:
            runs.append([value, 1])
    return runs`,englishPseudocode:{javascript:`FUNCTION pack consecutive equal readings
    Begin with an empty list of runs
    For each reading:
        If it matches the last recorded run, extend that run
        Otherwise begin a one-reading run
    Return the completed runs`,python:`FUNCTION pack consecutive equal readings
    Begin with an empty list of runs
    For each reading:
        If it matches the last recorded run, extend that run
        Otherwise begin a one-reading run
    Return the completed runs`},walkthrough:`1. Read [2,2,4,2]. Start the first run with [2,1], then extend it to [2,2].
2. The 4 starts [4,1]. The last 2 begins another run because its neighbor is 4.
3. Return [[2,2],[4,1],[2,1]].`,pythonWalkthrough:`1. Read [2,2,4,2]. Start the first run with [2,1], then extend it to [2,2].
2. The 4 starts [4,1]. The last 2 begins another run because its neighbor is 4.
3. Return [[2,2],[4,1],[2,1]].`,explanation:"A run ends at the first different reading, so separated copies stay separate.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of readings; space includes the returned runs"},example:`readings = [2, 2, 4, 2]
Output = [[2, 2], [4, 1], [2, 1]]`}],a={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
