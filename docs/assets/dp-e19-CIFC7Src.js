const e=`Compare 007 and 107 when counting zero digits in the usual spelling of each number. Identify when the number has started.

The padded spelling contains at least one decimal digit. The spelling of zero itself has one zero.

**Examples**

\`\`\`text
padded = "007"
Output = 0
\`\`\`

\`\`\`text
padded = "107"
Output = 1
\`\`\`

\`\`\`text
padded = "000"
Output = 1
\`\`\``,t=[{title:"Recognize a leading zero",intuition:"A zero counts only after the number starts, except that the number zero itself is spelled with one zero.",approach:"Begin counting zero digits at the first nonzero digit and handle the spelling of zero separately.",hints:["Where would you begin writing the number in ordinary decimal notation?"],code:`function solve(padded) {
    let started = false;
    let zeros = 0;
    for (const digit of padded) {
        if (digit !== "0") {
            started = true;
        }
        if (started && (digit === "0")) {
            zeros += 1;
        }
    }
    return (started ? zeros : 1);
}`,pythonCode:`def solve(padded):
    started = False
    zeros = 0
    for digit in padded:
        if digit != "0":
            started = True
        if started and digit == "0":
            zeros += 1
    return zeros if started else 1`,englishPseudocode:{javascript:`FUNCTION count zeros in ordinary spelling
    Ignore zero padding before the first nonzero digit
    After the number starts, count every zero
    If it never starts, return one for the spelling of zero
    Otherwise return the count`,python:`FUNCTION count zeros in ordinary spelling
    Ignore zero padding before the first nonzero digit
    After the number starts, count every zero
    If it never starts, return one for the spelling of zero
    Otherwise return the count`},walkthrough:`In 007, the two leading zeros occur before the number starts.
Reading 7 starts it.
No later zeros occur, so return 0.`,pythonWalkthrough:`In 007, the two leading zeros occur before the number starts.
Reading 7 starts it.
No later zeros occur, so return 0.`,explanation:"A zero between real digits survives even though identical padding digits were ignored at the beginning.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"Length of the padded input string."},example:`padded = "007"
Output = 0`}],n=[{args:["007"],want:0},{args:["107"],want:1},{args:["000"],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
