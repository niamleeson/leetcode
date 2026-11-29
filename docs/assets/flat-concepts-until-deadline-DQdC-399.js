const e=`Tasks start at starts and finish at finishes, with equal-length arrays of integer times. Each task receives the same nonnegative time allowance measured from its own start. Return one success flag per task, keeping ties as successes.

**Examples**

\`\`\`text
starts = [2, 5]
finishes = [7, 7]
deadline = 4
Output = [false, true]
\`\`\`

\`\`\`text
starts = []
finishes = []
deadline = 1
Output = []
\`\`\``,t=[{title:"Classify a batch of timed requests",intuition:"A relative allowance becomes a different absolute deadline for each request.",hints:["Will two tasks that finish together necessarily both succeed?"],approach:"Translate each allowance to the same clock as its finish time, then compare.",code:`function solve(starts, finishes, deadline) {
    return finishes.map((end, i) => end <= starts[i] + deadline);
}`,pythonCode:`def solve(starts, finishes, deadline):
    return [end <= start + deadline for start, end in zip(starts, finishes)]`,walkthrough:`Starts [2, 5] with allowance 4 give deadlines 6 and 9. Both tasks finish at 7.
The first is late and the second is on time. Return [false, true].`,pythonWalkthrough:`Starts [2, 5] with allowance 4 give deadlines 6 and 9. Both tasks finish at 7.
The first is late and the second is on time. Return [false, true].`,explanation:"The earlier-starting task has used more of its allowance at the same wall-clock time.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of timed requests including the returned flags"},englishPseudocode:{javascript:`FUNCTION classify a batch of timed requests
    Pair each request’s start and finish
        Set its deadline from its own start and the common allowance
        Keep whether it finished by that deadline
    Return the flags in request order`,python:`FUNCTION classify a batch of timed requests
    Pair each request’s start and finish
        Set its deadline from its own start and the common allowance
        Keep whether it finished by that deadline
    Return the flags in request order`},example:`starts = [2, 5]
finishes = [7, 7]
deadline = 4
Output = [false, true]`}],s=[{args:[[2,5],[7,7],4],want:[!1,!0]},{args:[[],[],1],want:[]},{args:[[1],[1],0],want:[!0]}],a={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,a as default,e as descriptionMarkdown,t as solutions};
