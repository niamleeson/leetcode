const e=`Given a nonempty row of integers and a valid starting index, return how many consecutive entries from that index equal its first value.

**Examples**

\`\`\`text
readings = [7, 0, 0, 9]
start = 1
Output = 2
\`\`\`

\`\`\`text
readings = [4]
start = 0
Output = 1
\`\`\``,n=[{title:"Measure one run of equal readings",intuition:"A run ends exactly where the sensor reading changes.",approach:"Keep the starting value and count consecutive copies before a different value or the row end.",hints:["If the next reading differs, how many readings already belong to the run?"],code:`function solve(readings, start) {
    let end = start + 1;
    while (end < readings.length && readings[end] === readings[start]) end++;
    return end - start;
}`,pythonCode:`def solve(readings, start):
    end = start + 1
    while end < len(readings) and readings[end] == readings[start]:
        end += 1
    return end - start`,englishPseudocode:{javascript:`FUNCTION measure one run of equal readings
    Remember the first reading in the run
    Advance over each consecutive reading equal to it
    Return the number of readings covered`,python:`FUNCTION measure one run of equal readings
    Remember the first reading in the run
    Advance over each consecutive reading equal to it
    Return the number of readings covered`},walkthrough:`1. For [7, 0, 0, 9] at start 1, the readings at 1 and 2 are both zero.
2. The 9 at index 3 ends the run.
3. Return 2.`,pythonWalkthrough:`1. For [7, 0, 0, 9] at start 1, the readings at 1 and 2 are both zero.
2. The 9 at index 3 ends the run.
3. Return 2.`,explanation:"The first unprocessed position is one step past the run. Subtracting its start gives its length.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"number of consecutive matching readings at this start"},example:`readings = [7, 0, 0, 9]
start = 1
Output = 2`}],t=[{args:[[7,0,0,9],1],want:2},{args:[[4],0],want:1},{args:[[5,5,5],1],want:2}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
