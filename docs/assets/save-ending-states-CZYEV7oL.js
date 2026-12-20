const n="At each index, count consecutive 1s **looking left**. Include the current bit. A 0 gets a count of 0.\n\nWrite `solve(bits)` to return the counts in the original order. Empty input gives `[]`.\n\n**Examples**\n\n```text\nbits = [1, 1, 0, 1]\nOutput = [1, 2, 0, 1]\n```\n\nAt the second 1, the run has length 2.\n\n```text\nbits = [0, 1, 1, 0]\nOutput = [0, 1, 2, 0]\n```",e=[{title:"Save each count as you go",intuition:"The last exercise returned the final count. Now you need every count along the way.",approach:"Use the same counter. After each update, append its value to the list called ending.",hints:["How many entries should the output have?","Update the count before saving it."],code:`function solve(bits) {
    const ending = [];
    let run = 0;
    for (const bit of bits) {
        if (bit === 1) {
            run++;
        } else {
            run = 0;
        }
        ending.push(run);
    }
    return ending;
}`,pythonCode:`def solve(bits):
    ending = []
    run = 0
    for bit in bits:
        if bit == 1:
            run += 1
        else:
            run = 0
        ending.append(run)
    return ending`,englishPseudocode:{javascript:`FUNCTION save the lengths ending at every index
    Create an empty answer array and set the current run to zero
    FOR each bit from left to right
        Extend the run by one for a one, or reset it to zero for a zero
        Append that updated length to the answer array
    RETURN the answer array`,python:`FUNCTION save the lengths ending at every index
    Begin with an empty list and a run length of zero
    FOR each bit in input order
        Update the trailing run for this bit
        Append its length to the list, including zero lengths
    RETURN the list`},walkthrough:`1. The first 1 gives ending = [1].
2. The next 1 extends the run, giving [1, 2].
3. Save 0, then 1. Return [1, 2, 0, 1].`,pythonWalkthrough:`1. The first 1 gives ending = [1].
2. The next 1 extends the run, giving [1, 2].
3. Save 0, then 1. Return [1, 2, 0, 1].`,explanation:"The part from the start through index i is a prefix. Each entry ending[i] answers the first exercise for that prefix. One scan fills the whole table.",timeComplexity:"O(n)",spaceComplexity:"O(n) for the returned table, plus O(1) auxiliary space",variables:{n:"number of bits"},example:`bits = [1, 1, 0, 1]
Output = [1, 2, 0, 1]`}],t=[{args:[[1,1,0,1]],want:[1,2,0,1]},{args:[[0,1,1,0]],want:[0,1,2,0]},{args:[[1,1,1,0,1,1]],want:[1,2,3,0,1,2]},{args:[[]],want:[]},{args:[[0]],want:[0]},{args:[[1]],want:[1]},{args:[[1,1,1,1]],want:[1,2,3,4]},{args:[[0,0,0]],want:[0,0,0]},{args:[[0,1,0,1]],want:[0,1,0,1]}],r={question:"What do you save after reading each bit?",answer:"Save the current count, including a 0 whenever the run breaks."},a={descriptionMarkdown:n,solutions:e,cases:t,designCheck:r};export{t as cases,a as default,n as descriptionMarkdown,r as designCheck,e as solutions};
