const t="At each index, count consecutive 1s **looking right**. Include the current bit. A 0 gets a count of 0.\n\nWrite `solve(bits)` to return the counts in the original order. Empty input gives `[]`.\n\n**Examples**\n\n```text\nbits = [1, 1, 0, 1]\nOutput = [2, 1, 0, 1]\n```\n\nThe first 1 starts a run of two. The second starts a run of one.\n\n```text\nbits = [0, 1, 1, 0]\nOutput = [0, 2, 1, 0]\n```",n=[{title:"Fill the list from the right",intuition:"A 1 adds one to the run that starts immediately to its right.",approach:"Start at the last bit. Add 1 for a 1 or reset to 0 for a 0. Write the count at the index you just visited.",hints:["What can start at a 0?","Write each answer in its original slot."],code:`function solve(bits) {
    const starting = new Array(bits.length);
    let run = 0;
    for (let i = bits.length - 1; i >= 0; i--) {
        if (bits[i] === 1) {
            run++;
        } else {
            run = 0;
        }
        starting[i] = run;
    }
    return starting;
}`,pythonCode:`def solve(bits):
    starting = [0] * len(bits)
    run = 0
    for i in range(len(bits) - 1, -1, -1):
        if bits[i] == 1:
            run += 1
        else:
            run = 0
        starting[i] = run
    return starting`,englishPseudocode:{javascript:`FUNCTION save the lengths starting at every index
    Reserve one answer slot per bit and set the run to zero
    FOR each index from the last down to zero
        If its bit is one, extend the run by one
        Otherwise reset the run to zero
        Write the run into the answer slot at this same index
    RETURN the answer array`,python:`FUNCTION save the lengths starting at every index
    Make a list the same length as the input and start the run at zero
    FOR each index in descending order
        Update the run from the bit at this index
        Save the new length at this index in the list
    RETURN the list in its original index order`},walkthrough:`1. Start at the last 1. Write 1 at index 3.
2. The 0 at index 2 resets the count. Write 0 there.
3. Write 1 at index 1 and 2 at index 0. Return [2, 1, 0, 1].`,pythonWalkthrough:`1. Start at the last 1. Write 1 at index 3.
2. The 0 at index 2 resets the count. Write 0 there.
3. Write 1 at index 1 and 2 at index 0. Return [2, 1, 0, 1].`,explanation:"The part from index i to the end is a suffix. The suffix table starting[i] tells you how many 1s you can take from i before a zero stops you.",timeComplexity:"O(n)",spaceComplexity:"O(n) for the returned table, plus O(1) auxiliary space",variables:{n:"number of bits"},example:`bits = [1, 1, 0, 1]
Output = [2, 1, 0, 1]`}],e=[{args:[[1,1,0,1]],want:[2,1,0,1]},{args:[[0,1,1,0]],want:[0,2,1,0]},{args:[[1,1,1,0,1,1]],want:[3,2,1,0,2,1]},{args:[[]],want:[]},{args:[[0]],want:[0]},{args:[[1]],want:[1]},{args:[[1,1,1,1]],want:[4,3,2,1]},{args:[[0,0,0]],want:[0,0,0]},{args:[[0,1,1]],want:[0,2,1]},{args:[[1,0,1,1,0]],want:[1,0,2,1,0]}],i={question:"Which count helps you fill a 1 at index i?",answer:"The count at i + 1. Compute it first by scanning from right to left."},a={descriptionMarkdown:t,solutions:n,cases:e,designCheck:i};export{e as cases,a as default,t as descriptionMarkdown,i as designCheck,n as solutions};
