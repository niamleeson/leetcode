const e="On squares 0 through 3, a fair coin moves you one or two squares. Stop on reaching or passing 3. Use the two known successor expectations to work back to square 0.\n\n**Examples**\n\n```text\nfinish = 3\nOutput = 2.25\n```\n\n```text\nfinish = 0\nOutput = 0\n```",t=[{title:"Finish a tiny board",intuition:"One flip is spent now. After it, the remaining cost is the average for the two equally likely landing squares.",approach:"Set the finish costs to zero, then fill the earlier squares from the expected costs of their two destinations.",hints:["Which squares require no more flips?"],code:`function solve(finish) {
    let expected = Array(finish + 2).fill(0);
    for (let pos = finish - 1; pos > -1; pos--) {
        expected[pos] = 1 + ((expected[pos + 1] + expected[pos + 2]) / 2);
    }
    return expected[0];
}`,pythonCode:`def solve(finish):
    expected = [0] * (finish + 2)
    for pos in range(finish - 1, -1, -1):
        expected[pos] = 1 + (expected[pos + 1] + expected[pos + 2]) / 2
    return expected[0]`,englishPseudocode:{javascript:`FUNCTION find the expected flips to finish
    Give the finish and the overshoot square zero remaining cost
    Work backward from the last unfinished square
        Pay one flip now and add the average remaining flips from the two destinations
    Return the expectation at the start`,python:`FUNCTION find the expected flips to finish
    Give the finish and the overshoot square zero remaining cost
    Work backward from the last unfinished square
        Pay one flip now and add the average remaining flips from the two destinations
    Return the expectation at the start`},walkthrough:`Finish at 3: squares 3 and 4 cost 0.
At 2: 1 flip.
At 1: 1 + (1 + 0)/2 = 1.5.
At 0: 1 + (1.5 + 1)/2 = 2.25.`,pythonWalkthrough:`Finish at 3: squares 3 and 4 cost 0.
At 2: 1 flip.
At 1: 1 + (1 + 0)/2 = 1.5.
At 0: 1 + (1.5 + 1)/2 = 2.25.`,explanation:"Both successors are farther along, so reading them in a backward pass gives completed expectations.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of squares before the finish."},example:`finish = 3
Output = 2.25`}],n=[{args:[3],want:2.25},{args:[0],want:0}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
