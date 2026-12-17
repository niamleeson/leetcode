const t=`Write solve(bits). Return an array starting where starting[i] counts the consecutive ones beginning exactly at zero-based index i and extending to the right. Keep each answer at its original index. For empty input return [].

**Examples**

\`\`\`text
bits = [1, 1, 1, 0, 1, 1]
Output = [3, 2, 1, 0, 2, 1]
\`\`\`

At index 0 you can take three ones before hitting the zero. At index 1 only two of those ones remain.

\`\`\`text
bits = [0, 1, 1]
Output = [0, 2, 1]
\`\`\`

The two ones are counted from their own starting positions. The first position contains a zero.`,e=[{title:"Build the table from the right",intuition:"Suppose index i holds a 1 and you already know how many ones begin at i + 1. Put the current 1 in front of that run. Scanning backward makes the answer for i + 1 available just when you need it. The suffix at index i is the part from i through the end. Here its state counts the run touching its first position.",approach:"Allocate a table of the same length as bits. Start with a run of 0 just beyond the last index. Visit the indices from right to left. Extend or reset the run at each bit, then write the result into starting at that same index.",hints:["If the last bit is 1, what length starts there? What if it is 0?","When visiting index i, which neighboring index must you have processed already? Where should you write the new length?"],code:`function solve(bits) {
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
    RETURN the list in its original index order`},walkthrough:`1. In [1, 1, 1, 0, 1, 1], visit index 5 first. Write 1 into starting[5]. Index 4 adds another 1, so write 2 into starting[4].
2. Index 3 contains 0. Reset the run and write 0 into starting[3].
3. Visit indices 2, 1, and 0. Their lengths are 1, 2, and 3 in visit order. Read the filled array from index 0 to return [3, 2, 1, 0, 2, 1].`,pythonWalkthrough:`1. Create six output slots. The range starts at index 5 and moves down through 0. The first two updates assign starting[5] = 1 and starting[4] = 2.
2. Set run to 0 at index 3. At indices 2, 1, and 0 it grows to 1, 2, and 3. Put each value in its matching slot.
3. Return [3, 2, 1, 0, 2, 1]. The result at index 0 describes the first run in the input.`,explanation:"Just before processing index i, run counts the ones starting immediately to its right. A 1 can extend them and a 0 must stop them. The initial length of 0 handles the right edge. Each table entry takes constant work, so all starting lengths are available after one O(n) scan.",timeComplexity:"O(n)",spaceComplexity:"O(n) for the returned table, plus O(1) auxiliary space",variables:{n:"number of bits"},example:`bits = [1, 1, 1, 0, 1, 1]
Output = [3, 2, 1, 0, 2, 1]`}],n=[{args:[[1,1,1,0,1,1]],want:[3,2,1,0,2,1]},{args:[[]],want:[]},{args:[[0]],want:[0]},{args:[[1]],want:[1]},{args:[[1,1,1,1]],want:[4,3,2,1]},{args:[[0,0,0]],want:[0,0,0]},{args:[[0,1,1]],want:[0,2,1]},{args:[[1,0,1,1,0]],want:[1,0,2,1,0]}],i={question:"In [1, 1, 0, 1], you want the consecutive ones starting at index 1. If that bit is 1, which neighbor’s answer do you need? Decide which index to fill first and how to keep the output in the original index order.",answer:"At index 1 you need the answer at index 2, since a run starting at 1 can continue to the right. Fill from the last index backward, treating the position past the end as length 0. Write into the original index. The result is [2, 1, 0, 1]."},a={descriptionMarkdown:t,solutions:e,cases:n,designCheck:i};export{n as cases,a as default,t as descriptionMarkdown,i as designCheck,e as solutions};
