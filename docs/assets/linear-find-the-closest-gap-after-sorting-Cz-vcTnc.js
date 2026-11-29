const e="Given at least two integer readings, return the smallest absolute difference between any two entries. Equal readings at different positions count.\n\n**Examples**\n\n```text\nreadings = [9, 2, 6]\nOutput = 3\n```\n\n```text\nreadings = [4, 4]\nOutput = 0\n```",t=[{title:"Find the closest gap after sorting",intuition:"In sorted order any two non-neighbors have another value between them, giving a gap at least as small.",approach:"Sort a copy and inspect consecutive differences, keeping the smallest.",hints:["Which gap should two equal values contribute?"],code:`function solve(readings) {
    const sorted = readings.slice().sort((a, b) => a - b);
    let gap = sorted[1] - sorted[0];
    for (let i = 2; i < sorted.length; i++) {
        gap = Math.min(gap, sorted[i] - sorted[i - 1]);
    }
    return gap;
}`,pythonCode:`def solve(readings):
    ordered = sorted(readings)
    gap = ordered[1] - ordered[0]
    for i in range(2, len(ordered)):
        gap = min(gap, ordered[i] - ordered[i - 1])
    return gap`,englishPseudocode:{javascript:`FUNCTION find the closest gap after sorting
    Sort a copy from smallest to largest
    Start with the gap between the first two entries
    For each subsequent entry:
        Compare its distance from its preceding neighbor with the smallest gap so far
    Return the smallest gap`,python:`FUNCTION find the closest gap after sorting
    Sort a copy from smallest to largest
    Start with the gap between the first two entries
    For each subsequent entry:
        Compare its distance from its preceding neighbor with the smallest gap so far
    Return the smallest gap`},walkthrough:`1. For [9, 2, 6], sort to get [2, 6, 9].
2. The first gap is 4.
3. The next gap is 3, so replace the best.
4. Return 3.`,pythonWalkthrough:`1. For [9, 2, 6], sort to get [2, 6, 9].
2. The first gap is 4.
3. The next gap is 3, so replace the best.
4. Return 3.`,explanation:"Sorting reduces all possible pairs to neighboring candidates for the minimum difference.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of readings; space includes the sorted copy"},example:`readings = [9, 2, 6]
Output = 3`}],n=[{args:[[9,2,6]],want:3},{args:[[4,4]],want:0},{args:[[-2,3,0]],want:2}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
