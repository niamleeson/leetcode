const n="Return the total number of nonempty strictly increasing contiguous slices of the integer readings. Count different positions separately. An empty input has zero slices.\n\n**Examples**\n\n```text\nreadings = [1, 3, 2, 4]\nOutput = 6\n```\n\n```text\nreadings = [4, 4]\nOutput = 2\n```",e=[{title:"Count every increasing slice",intuition:"Every slice has exactly one final position, so count the slices ending at each reading and add them once.",hints:["After you update the current run, how many new slices end here?"],approach:"Extend or restart the run, then add its length to the total for each ending position.",explanation:"Adding once per final position avoids double-counting any starting and ending pair.",code:`function solve(readings) {
    let run = 0;
    let total = 0;
    for (let i = 0; i < readings.length; i++) {
        if (i > 0 && readings[i] > readings[i - 1]) run++;
        else run = 1;
        total += run;
    }
    return total;
}`,pythonCode:`def solve(readings):
    run = total = 0
    for i, value in enumerate(readings):
        if i > 0 and value > readings[i - 1]:
            run += 1
        else:
            run = 1
        total += run
    return total`,englishPseudocode:{javascript:`FUNCTION count every increasing slice
    Start with no readings and zero slices.
    At each new reading:
        Extend the run if the previous reading was smaller.
        Otherwise start a new run of one reading.
        Add the number of suffixes ending here to the total.
    Return the total.`,python:`FUNCTION count every increasing slice
    Start with no readings and zero slices.
    At each new reading:
        Extend the run if the previous reading was smaller.
        Otherwise start a new run of one reading.
        Add the number of suffixes ending here to the total.
    Return the total.`},walkthrough:`At 1, start a run of length 1. Total 1.
At 3, extend to 2. Total 3.
At 2, restart at 1. Total 4.
At 4, extend to 2. Total 6. Return 6.`,pythonWalkthrough:`At 1, start a run of length 1. Total 1.
At 3, extend to 2. Total 3.
At 2, restart at 1. Total 4.
At 4, extend to 2. Total 6. Return 6.`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of readings."},example:`readings = [1, 3, 2, 4]
Output = 6`}],t=[{args:[[1,3,2,4]],want:6},{args:[[4,4]],want:2},{args:[[]],want:0}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
