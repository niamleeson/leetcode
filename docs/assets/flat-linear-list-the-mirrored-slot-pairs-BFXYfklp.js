const t="For a row of n slots, return all distinct mirrored pairs of indices from the outside in. Exclude a center slot paired with itself.\n\n**Examples**\n\n```text\nn = 5\nOutput = [[0, 4], [1, 3]]\n```\n\n```text\nn = 2\nOutput = [[0, 1]]\n```",e=[{title:"List the mirrored slot pairs",intuition:"After pairing the two ends, the problem becomes the same task on the remaining interior.",approach:"Place one pointer at each end. While the pointers name different slots in order. Return the recorded pairs.",hints:["When is there no distinct partner left?"],code:`function solve(n) {
    const pairs = [];
    let left = 0;
    let right = n - 1;
    while (left < right) {
        pairs.push([left, right]);
        left++;
        right--;
    }
    return pairs;
}`,pythonCode:`def solve(n):
    left, right = 0, n - 1
    pairs = []
    while left < right:
        pairs.append([left, right])
        left += 1
        right -= 1
    return pairs`,englishPseudocode:{javascript:`FUNCTION list the mirrored slot pairs
    Place one pointer at each end
    While the pointers name different slots in order:
        Record their positions and move both inward
    Return the recorded pairs`,python:`FUNCTION list the mirrored slot pairs
    Place one pointer at each end
    While the pointers name different slots in order:
        Record their positions and move both inward
    Return the recorded pairs`},walkthrough:`1. For five slots, first pair 0 with 4.
2. Next pair 1 with 3. Both pointers arrive at 2; stop.
3. Return [[0, 4], [1, 3]].`,pythonWalkthrough:`1. For five slots, first pair 0 with 4.
2. Next pair 1 with 3. Both pointers arrive at 2; stop.
3. Return [[0, 4], [1, 3]].`,explanation:"Each step removes exactly one pair from further consideration.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of slots; space includes the output"},example:`n = 5
Output = [[0, 4], [1, 3]]`}],n=[{args:[5],want:[[0,4],[1,3]]},{args:[2],want:[[0,1]]},{args:[0],want:[]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
