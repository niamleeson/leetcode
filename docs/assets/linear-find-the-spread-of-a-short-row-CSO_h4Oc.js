const e="Given a nonempty list of readings, return the difference between its largest and smallest values.\n\n**Examples**\n\n```text\nreadings = [4, 1, 5]\nOutput = 4\n```\n\n```text\nreadings = [-4]\nOutput = 0\n```",n=[{title:"Find the spread of a short row",intuition:"The largest distance between readings is determined by the two extremes.",approach:"Start both extremes at the first reading and update them as later readings arrive.",hints:["Why is the first reading a safe starting value even when all values are negative?"],code:`function solve(readings) {
    let lo = readings[0];
    let hi = readings[0];
    for (let i = 1; i < readings.length; i++) {
        lo = Math.min(lo, readings[i]);
        hi = Math.max(hi, readings[i]);
    }
    return hi - lo;
}`,pythonCode:`def solve(readings):
    lo = hi = readings[0]
    for i in range(1, len(readings)):
        lo = min(lo, readings[i])
        hi = max(hi, readings[i])
    return hi - lo`,englishPseudocode:{javascript:`FUNCTION find the spread of a short row
    Start the smallest and largest values at the first reading
    For every remaining reading:
        Lower the minimum or raise the maximum if needed
    Return the distance between the two extremes`,python:`FUNCTION find the spread of a short row
    Start the smallest and largest values at the first reading
    For every remaining reading:
        Lower the minimum or raise the maximum if needed
    Return the distance between the two extremes`},walkthrough:`1. For [4, 1, 5], start with both ends at 4.
2. Reading 1 lowers the minimum to 1.
3. Reading 5 raises the maximum to 5.
4. The spread is 5 minus 1, so return 4.`,pythonWalkthrough:`1. For [4, 1, 5], start with both ends at 4.
2. Reading 1 lowers the minimum to 1.
3. Reading 5 raises the maximum to 5.
4. The spread is 5 minus 1, so return 4.`,explanation:"The stored extremes summarize all previously examined items in constant space.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of readings"},example:`readings = [4, 1, 5]
Output = 4`}],t=[{args:[[4,1,5]],want:4},{args:[[-4]],want:0},{args:[[-5,-3,-9]],want:6}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
