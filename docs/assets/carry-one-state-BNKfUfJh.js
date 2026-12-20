const t="Write `solve(bits)` to count the **consecutive 1s at the end** of a list of 0s and 1s. Return `0` for an empty list.\n\n**Examples**\n\n```text\nbits = [1, 1, 0, 1]\nOutput = 1\n```\n\nOnly the last 1 comes after the zero.\n\n```text\nbits = [0, 1, 1, 0]\nOutput = 0\n```\n\nThe list ends in 0.",n=[{title:"Keep one count",intuition:"A run is a group of consecutive values. To extend a run of 1s, you only need its current length.",approach:"Start at 0. Read left to right. Add 1 for each 1 and reset to 0 at each 0. Return the final count.",hints:["What count should you have before reading any bits?","Try saying the count aloud after each bit."],code:`function solve(bits) {
    let run = 0;
    for (const bit of bits) {
        if (bit === 1) {
            run++;
        } else {
            run = 0;
        }
    }
    return run;
}`,pythonCode:`def solve(bits):
    run = 0
    for bit in bits:
        if bit == 1:
            run += 1
        else:
            run = 0
    return run`,englishPseudocode:{javascript:`FUNCTION count the trailing ones
    Set the current run length to zero
    FOR each bit from left to right
        IF the bit is one, add one to the run length
        OTHERWISE reset the run length to zero
    RETURN the current run length`,python:`FUNCTION count the trailing ones
    Begin with an empty run of length zero
    FOR each bit in arrival order
        Extend the run by one for a one
        Reset the run to zero for a zero
    RETURN the length after the last bit`},walkthrough:`1. Start with run = 0.
2. The first two 1s raise the count to 1, then 2.
3. The 0 resets it. The last 1 brings it to 1. Return 1.`,pythonWalkthrough:`1. Start with run = 0.
2. The first two 1s raise the count to 1, then 2.
3. The 0 resets it. The last 1 brings it to 1. Return 1.`,explanation:"This is a small example of dynamic programming (DP). After each bit, you reuse the previous answer to get the next one. The count you carry forward is the DP state.",timeComplexity:"O(n)",spaceComplexity:"O(1)",variables:{n:"number of bits"},example:`bits = [1, 1, 0, 1]
Output = 1`}],e=[{args:[[1,1,0,1]],want:1},{args:[[0,1,1,0]],want:0},{args:[[1,1,1,0,1,1]],want:2},{args:[[]],want:0},{args:[[0]],want:0},{args:[[1]],want:1},{args:[[1,1,1,1]],want:4},{args:[[1,0,1,0,1]],want:1}],r={question:"You counted two 1s in a row. What happens at a 0?",answer:"The count goes back to 0. Any new run starts after that zero."},o={descriptionMarkdown:t,solutions:n,cases:e,designCheck:r};export{e as cases,o as default,t as descriptionMarkdown,r as designCheck,n as solutions};
