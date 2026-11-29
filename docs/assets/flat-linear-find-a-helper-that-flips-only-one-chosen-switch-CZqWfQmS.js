const e=`Choose a first switch to pair with switch pos as the second. The first gets OR and the second gets XOR of their old bits. Return the earliest helper index that changes only pos, or -1 if none works. bits is nonempty and pos is valid.

**Examples**

\`\`\`text
bits = [0, 1, 1]
pos = 1
Output = 2
\`\`\`

\`\`\`text
bits = [0, 1, 0]
pos = 1
Output = -1
\`\`\``,t=[{args:[[0,1,1],1],want:2},{args:[[0,1,0],1],want:-1}],s=[{title:"Find a helper that flips only one chosen switch",intuition:"With a lit helper the first output stays lit, and XOR with one flips the second switch. A dark helper leaves the chosen second switch unchanged and may light the helper itself.",approach:"Inspect possible helpers in order. Report failure if there is no such helper.",hints:["Can a switch use itself as the other member of the pair?"],code:`function solve(bits, pos) {
    for (let i = 0; i < bits.length; i++) {
        if (((i !== pos) && (bits[i] === 1))) {
            return i;
        }
    }
    return -1;
}`,pythonCode:`def solve(bits, pos):
    for i in range(len(bits)):
        if i != pos and bits[i] == 1:
            return i
    return -1`,englishPseudocode:{javascript:`FUNCTION find a helper that flips only one chosen switch
    Inspect possible helpers in order
        Skip the chosen switch itself
        Return the first other switch that is lit
    Report failure if there is no such helper`,python:`FUNCTION find a helper that flips only one chosen switch
    Inspect possible helpers in order
        Skip the chosen switch itself
        Return the first other switch that is lit
    Report failure if there is no such helper`},walkthrough:`1. For [0,1,1] flip switch 1. Slot 0 is dark, and slot 1 is the chosen switch.
2. Slot 2 is lit, so choose ordered pair (2,1). Its old bits 11 become 10.
3. Only slot 1 turns off. Return helper index 2.`,pythonWalkthrough:`1. For [0,1,1] flip switch 1. Slot 0 is dark, and slot 1 is the chosen switch.
2. Slot 2 is lit, so choose ordered pair (2,1). Its old bits 11 become 10.
3. Only slot 1 turns off. Return helper index 2.`,explanation:"A lit helper always survives in the first position, whether the second bit was zero or one. A lone surviving light therefore cannot turn itself off.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of switches"},example:`bits = [0, 1, 1]
pos = 1
Output = 2`}],n={descriptionMarkdown:e,cases:t,solutions:s};export{t as cases,n as default,e as descriptionMarkdown,s as solutions};
