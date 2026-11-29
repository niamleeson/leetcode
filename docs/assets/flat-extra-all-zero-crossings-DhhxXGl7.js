const e='Given a string of 0 and 1 balls, return the smallest number of neighboring swaps required to put all zeros before all ones. The balls within either color are interchangeable.\n\n**Examples**\n\n```text\nballs = "1010"\nOutput = 3\n```\n\n```text\nballs = "00011"\nOutput = 0\n```\n\n```text\nballs = ""\nOutput = 0\n```',n=[{title:"Count every required neighboring swap",intuition:"Charge a crossing to the zero that travels past an earlier one.",hints:["Keep how many ones have appeared. Every zero adds that count to the answer."],approach:"Scan left to right. Increase the number of seen ones on a one. On a zero, add all the seen ones to the required swaps.",explanation:"Each out-of-order pair must swap. Sliding each zero left past exactly the earlier ones realizes that lower bound.",code:`function solve(balls) {
    let ones = 0;
    let swaps = 0;
    for (const ball of balls) {
        if (ball === "1") ones++;
        else swaps += ones;
    }
    return swaps;
}`,pythonCode:`def solve(balls):
    ones = 0
    swaps = 0
    for ball in balls:
        if ball == "1":
            ones += 1
        else:
            swaps += ones
    return swaps`,englishPseudocode:{javascript:`FUNCTION count every required neighboring swap
    Begin with no earlier ones and no crossings.
    For each ball in left-to-right order:
        If it is a one, remember another earlier one.
        Otherwise count one crossing for each earlier one.
    Return all counted crossings.`,python:`FUNCTION count every required neighboring swap
    Begin with no earlier ones and no crossings.
    For each ball in left-to-right order:
        If it is a one, remember another earlier one.
        Otherwise count one crossing for each earlier one.
    Return all counted crossings.`},walkthrough:"For 1010, the first 1 raises the seen count to 1. The first 0 adds 1 swap. The next 1 raises the seen count to 2. The final 0 adds 2 more swaps. Return 3.",pythonWalkthrough:"For 1010, the first 1 raises the seen count to 1. The first 0 adds 1 swap. The next 1 raises the seen count to 2. The final 0 adds 2 more swaps. Return 3.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of balls"},example:`balls = "1010"
Output = 3`}],s=[{args:["1010"],want:3},{args:["00011"],want:0},{args:[""],want:0}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
