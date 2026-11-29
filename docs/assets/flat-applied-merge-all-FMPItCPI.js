const e="Given closed intervals [start, end] in any order, return their merged union in ascending order. Intervals that share an endpoint overlap. Single-point intervals are allowed.\n\n**Examples**\n\n```text\nintervals = [[7, 8], [3, 5], [1, 3]]\nOutput = [[1, 5], [7, 8]]\n```\n\n```text\nintervals = []\nOutput = []\n```",t=[{title:"Merge a whole list of closed intervals",intuition:"Once starts are sorted, a new interval can join only the latest merged group.",approach:"Order the intervals by their starting point. For each interval in that order: If it starts on or before the last merged interval ends, extend that interval as far as needed. Otherwise begin a separate merged interval. Return the merged intervals.",hints:["Once starts are sorted, a new interval can join only the latest merged group."],code:`function solve(intervals) {
    const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const [start, end] of sorted) {
        const last = merged[merged.length - 1];
        if (last && start <= last[1]) last[1] = Math.max(last[1], end);
        else merged.push([start, end]);
    }
    return merged;
}`,pythonCode:`def solve(intervals):
    merged = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,englishPseudocode:{javascript:`FUNCTION Merge a whole list of closed intervals
    Order the intervals by their starting point.
    For each interval in that order:
        If it starts on or before the last merged interval ends, extend that interval as far as needed.
        Otherwise begin a separate merged interval.
    Return the merged intervals.`,python:`FUNCTION Merge a whole list of closed intervals
    Order the intervals by their starting point.
    For each interval in that order:
        If it starts on or before the last merged interval ends, extend that interval as far as needed.
        Otherwise begin a separate merged interval.
    Return the merged intervals.`},walkthrough:`1. Sort the intervals to [1,3], [3,5], [7,8].
2. The second touches the first at 3, giving [1,5].
3. A gap before 7 starts a new group. Return [[1,5],[7,8]].`,pythonWalkthrough:`1. Sort the intervals to [1,3], [3,5], [7,8].
2. The second touches the first at 3, giving [1,5].
3. A gap before 7 starts a new group. Return [[1,5],[7,8]].`,explanation:"Any earlier group ends before the last group starts. A gap before the next interval cannot be filled by any later start.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of intervals"},example:`intervals = [[7, 8], [3, 5], [1, 3]]
Output = [[1, 5], [7, 8]]`}],n=[{args:[[[7,8],[3,5],[1,3]]],want:[[1,5],[7,8]]},{args:[[]],want:[]},{args:[[[3,7],[5,7],[0,4],[3,4]]],want:[[0,7]]},{args:[[[5,6],[1,3],[2,3],[3,4]]],want:[[1,4],[5,6]]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
