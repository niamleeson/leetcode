const t='Remove all leading L signs and trailing R signs from a road of L, R and S. Return the two boundaries of what remains as [first included index, first excluded index]. For an empty middle, return two equal boundaries. Remove the left run first.\n\n**Examples**\n\n```text\nroad = "LSLRR"\nOutput = [1, 3]\n```\n\n```text\nroad = "LLRR"\nOutput = [2, 2]\n```\n\n```text\nroad = ""\nOutput = [0, 0]\n```',e=[{title:"Find the interval between the escape runs",intuition:"The right boundary can move independently once the left boundary is known.",hints:["Stop the right scan when the two boundaries meet."],approach:"Skip the left run forward, then skip the right run backward, without crossing the first boundary.",explanation:"All discarded signs are in one of the two boundary runs. The scans stop at the first signs that must stay or meet if there are none.",code:`function solve(road) {
    let start = 0;
    let end = road.length;
    while (start < end && road[start] === "L") start++;
    while (start < end && road[end - 1] === "R") end--;
    return [start, end];
}`,pythonCode:`def solve(road):
    start = 0
    end = len(road)
    while start < end and road[start] == "L":
        start += 1
    while start < end and road[end - 1] == "R":
        end -= 1
    return [start, end]`,englishPseudocode:{javascript:`FUNCTION find the interval between the escape runs
    Place a boundary at each end of the road.
    While the first included sign points left:
        Move the start forward.
    While the remaining last sign points right:
        Move the end backward.
    Return both boundaries.`,python:`FUNCTION find the interval between the escape runs
    Place a boundary at each end of the road.
    While the first included sign points left:
        Move the start forward.
    While the remaining last sign points right:
        Move the end backward.
    Return both boundaries.`},walkthrough:"On LSLRR, start at [0, 5]. The outer L moves the start to 1. Two trailing R signs move the end to 4, then 3. Index 2 is L so it stays. Return [1, 3].",pythonWalkthrough:"On LSLRR, start at [0, 5]. The outer L moves the start to 1. Two trailing R signs move the end to 4, then 3. Index 2 is L so it stays. Return [1, 3].",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of signs"},example:`road = "LSLRR"
Output = [1, 3]`}],n=[{args:["LSLRR"],want:[1,3]},{args:["LLRR"],want:[2,2]},{args:[""],want:[0,0]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
