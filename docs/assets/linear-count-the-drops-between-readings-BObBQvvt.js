const e="Return how many readings are strictly smaller than the immediately preceding reading.\n\n**Examples**\n\n```text\nreadings = [5, 3, 3, 1]\nOutput = 2\n```\n\n```text\nreadings = []\nOutput = 0\n```",n=[{title:"Count the drops between readings",intuition:"Every adjacent pair contributes independently to the answer.",approach:"Start at the second reading and check it against its left neighbor.",hints:["How many adjacent pairs are available in a one-element row?"],code:`function solve(readings) {
    let drops = 0;
    for (let i = 1; i < readings.length; i++) {
        if (readings[i] < readings[i - 1]) drops++;
    }
    return drops;
}`,pythonCode:`def solve(readings):
    drops = 0
    for i in range(1, len(readings)):
        if readings[i] < readings[i - 1]:
            drops += 1
    return drops`,englishPseudocode:{javascript:`FUNCTION count the drops between readings
    Begin with zero drops
    For each reading after the first:
        If it is smaller than the previous reading, count one drop
    Return the count`,python:`FUNCTION count the drops between readings
    Begin with zero drops
    For each reading after the first:
        If it is smaller than the previous reading, count one drop
    Return the count`},walkthrough:`1. For [5, 3, 3, 1], the move 5 to 3 is a drop.
2. The two threes tie.
3. The move 3 to 1 is another drop.
4. Return 2.`,pythonWalkthrough:`1. For [5, 3, 3, 1], the move 5 to 3 is a drop.
2. The two threes tie.
3. The move 3 to 1 is another drop.
4. Return 2.`,explanation:"The scan starts at the second reading, so every comparison has a valid left neighbor.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of readings"},example:`readings = [5, 3, 3, 1]
Output = 2`}],t=[{args:[[5,3,3,1]],want:2},{args:[[]],want:0},{args:[[2]],want:0}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
