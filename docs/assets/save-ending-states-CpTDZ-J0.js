const e=`Write solve(bits). Return an array ending with one answer per input index. ending[i] is the number of consecutive ones that end exactly at zero-based index i. Keep the answers in input order. For empty input return [].

**Examples**

\`\`\`text
bits = [1, 1, 1, 0, 1, 1]
Output = [1, 2, 3, 0, 1, 2]
\`\`\`

The two groups of ones build lengths independently. The zero at index 3 contributes its own entry of 0.

\`\`\`text
bits = [0, 1, 0, 1]
Output = [0, 1, 0, 1]
\`\`\`

Each 1 starts a new run because the bit before it is 0.`,n=[{title:"Save the state at every index",intuition:"A single counter answers a question about the latest index. To ask how many ones end at index 2 after the scan is over, save the counter when you visit index 2. Doing that at every index builds a table. The prefix at index i is the part of the array from the beginning through i. The stored answer describes the run touching the last position of that prefix.",approach:"Scan the bits from left to right with the trailing-run counter. Update the counter for the current bit, then append its new value to ending. Return the full array.",hints:["How would you compute only the run ending at the bit you just saw?","Should you save the counter before or after processing the current bit? A zero also needs a table entry."],code:`function solve(bits) {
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
    RETURN the list`},walkthrough:`1. Start with ending = [] and run = 0. For the first three ones, append 1, then 2, then 3. The table is [1, 2, 3].
2. At index 3, reset run to 0 and push 0. The earlier entries stay in the array.
3. At indices 4 and 5, push 1 and 2. Return [1, 2, 3, 0, 1, 2]. A later lookup of ending[2] gives 3.`,pythonWalkthrough:`1. On the first three iterations, ending.append(run) records 1, 2, and 3.
2. At index 3, the zero resets run. Appending it puts 0 at ending[3], keeping list indices aligned with bits.
3. The final two iterations append 1 and 2. Return [1, 2, 3, 0, 1, 2].`,explanation:"For a 1, ending[i] equals the preceding run length plus one. For a 0 it equals zero. Before index 0 the preceding length is zero. Recording every update takes O(n) time and leaves a table that can answer any later ending-at-index query in O(1) time.",timeComplexity:"O(n)",spaceComplexity:"O(n) for the returned table, plus O(1) auxiliary space",variables:{n:"number of bits"},example:`bits = [1, 1, 1, 0, 1, 1]
Output = [1, 2, 3, 0, 1, 2]`}],t=[{args:[[1,1,1,0,1,1]],want:[1,2,3,0,1,2]},{args:[[]],want:[]},{args:[[0]],want:[0]},{args:[[1]],want:[1]},{args:[[1,1,1,1]],want:[1,2,3,4]},{args:[[0,0,0]],want:[0,0,0]},{args:[[0,1,0,1]],want:[0,1,0,1]}],r={question:"Suppose you read [1, 0, 1, 1] once and someone later asks about any index. What would you save there, and which earlier answer is enough to compute the next one? Sketch the loop before looking at the solution.",answer:"Save the current trailing length after each bit. The four entries are [1, 0, 1, 2]. On a one, the previous ending length plus 1 is enough. On a zero the entry is 0. Keeping only the final value 2 would lose the answer for a question about index 1."},i={descriptionMarkdown:e,solutions:n,cases:t,designCheck:r};export{t as cases,i as default,e as descriptionMarkdown,r as designCheck,n as solutions};
