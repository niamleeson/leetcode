const e=`Write solve(bits). The array bits contains only 0 and 1. Return the number of consecutive ones at the very end. An empty array has a trailing run of length 0.

Dynamic programming (DP) solves a series of smaller questions by reusing answers it has already found. Here each smaller question asks how many ones end at the latest bit. That answer is the state. Read left to right and carry just this state into the next update.

**Examples**

\`\`\`text
bits = [1, 1, 1, 0, 1, 1]
Output = 2
\`\`\`

The earlier three ones form the longest run anywhere. Only the last two reach the end.

\`\`\`text
bits = [0, 1, 1, 0]
Output = 0
\`\`\`

The final zero ends the run, even though two ones came immediately before it.`,t=[{title:"Carry one DP state",intuition:"Imagine covering the old bits with your hand. If the last thing you remember is “my trailing run has length two,” a new 1 changes the answer to three. A new 0 changes it to zero regardless of what lies under your hand.",approach:"Start the run length at 0 before reading any bits. Visit each bit once. Increase the length on a 1 and reset it to 0 on a 0. Return the length after the final bit.",hints:["What should the answer be before the first bit arrives?","If the incoming bit is 1, which previous run touches it? What length can end at a 0?"],code:`function solve(bits) {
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
    RETURN the length after the last bit`},walkthrough:`1. For [1, 1, 1, 0, 1, 1], run starts at 0. Indices 0, 1, and 2 raise it to 1, 2, then 3.
2. At index 3 the bit is 0, so set run to 0. The earlier three ones no longer touch the end.
3. Indices 4 and 5 raise run to 1 and then 2. Return 2.`,pythonWalkthrough:`1. Set run to 0 before the loop. On the first three iterations, bit equals 1 and run takes the values 1, 2, and 3.
2. The fourth bit is 0. The else branch resets run to 0.
3. The last two bits are 1, so the next lengths are 1 and 2. Return the final value, 2.`,explanation:"The base case is the answer before any bits arrive. It is 0 because there are no ones yet. The transition updates the answer when one bit arrives. A 1 extends the previous trailing run by one, and a 0 ends it. For example, after [1, 1, 1, 0] the maximum seen so far is 3 but the trailing length is 0. If another 1 arrives, the new trailing length is 1. Reusing the old trailing length takes constant work per bit, for O(n) time and one counter overall.",timeComplexity:"O(n)",spaceComplexity:"O(1)",variables:{n:"number of bits"},example:`bits = [1, 1, 1, 0, 1, 1]
Output = 2`}],n=[{args:[[1,1,1,0,1,1]],want:2},{args:[[]],want:0},{args:[[0]],want:0},{args:[[1]],want:1},{args:[[1,1,1,1]],want:4},{args:[[0,1,1,0]],want:0},{args:[[1,0,1,0,1]],want:1}],r={question:"Two streams end with [1, 1, 0] and [0, 1, 1]. Both have seen a longest run of 2. If the next bit is 1 in both streams, will their new trailing lengths agree? Describe the one number you would keep, its starting value, and how each possible bit changes it.",answer:"The new trailing lengths are 1 and 3. Before reading anything, the trailing length is 0. A zero resets it to 0 and a one adds 1. Remembering the longest run seen anywhere loses the information about what touches the end."},a={descriptionMarkdown:e,solutions:t,cases:n,designCheck:r};export{n as cases,a as default,e as descriptionMarkdown,r as designCheck,t as solutions};
