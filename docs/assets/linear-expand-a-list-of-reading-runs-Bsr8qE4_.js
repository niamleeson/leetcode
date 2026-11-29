const n="Each pair [value, positive count] describes a recorded run of equal readings. Expand all pairs in order and return the original list. The run list may be empty.\n\n**Examples**\n\n```text\nruns = [[7, 1], [0, 2], [9, 1]]\nOutput = [7, 0, 0, 9]\n```\n\n```text\nruns = []\nOutput = []\n```",e=[{title:"Expand a list of reading runs",intuition:"A compact run keeps exactly the value to repeat and the number of readings it represents.",approach:"Visit the pairs from left to right and write each value once per recorded copy.",hints:["When the second run starts, where should its first value go?"],code:`function solve(runs) {
    const readings = [];
    for (const [value, count] of runs) {
        for (let i = 0; i < count; i++) readings.push(value);
    }
    return readings;
}`,pythonCode:`def solve(runs):
    readings = []
    for value, count in runs:
        for _ in range(count):
            readings.append(value)
    return readings`,englishPseudocode:{javascript:`FUNCTION expand a list of reading runs
    Prepare an empty list of readings
    For each stored run, in order:
        Append the value once for every copy in that run
    Return the expanded list`,python:`FUNCTION expand a list of reading runs
    Prepare an empty list of readings
    For each stored run, in order:
        Append the value once for every copy in that run
    Return the expanded list`},walkthrough:`1. For [[7, 1], [0, 2], [9, 1]], the first run contributes 7.
2. The second adds 0 then 0.
3. The last adds 9.
4. Return [7, 0, 0, 9].`,pythonWalkthrough:`1. For [[7, 1], [0, 2], [9, 1]], the first run contributes 7.
2. The second adds 0 then 0.
3. The last adds 9.
4. Return [7, 0, 0, 9].`,explanation:"The order of runs and the count inside each run together recover the input sequence.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of output readings; each stored run is nonempty"},example:`runs = [[7, 1], [0, 2], [9, 1]]
Output = [7, 0, 0, 9]`}],t=[{args:[[[7,1],[0,2],[9,1]]],want:[7,0,0,9]},{args:[[]],want:[]},{args:[[[-1,3]]],want:[-1,-1,-1]}],r={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,r as default,n as descriptionMarkdown,e as solutions};
