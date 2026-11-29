const e=`Give A, B and C values 1, 2 and 4. Encode the same selection as 5. Read back which keys are present.

Supply up to 20 Boolean shelf positions ordered from the lowest bit upward.

**Examples**

\`\`\`text
picked = [true, false, true]
Output = [5, [true, false, true]]
\`\`\`

\`\`\`text
picked = [false]
Output = [0, [false]]
\`\`\``,t=[{title:"Store the same answers as one number",intuition:"Each shelf position gets a different power of two, so setting one bit preserves every other selection.",approach:"Set one bit per selected position, then test those positions to decode the marks.",hints:["Which position belongs to A even when A is absent?"],code:`function solve(picked) {
    let mask = 0;
    for (let i = 0; i < picked.length; i++) {
        if (picked[i]) {
            mask |= 1 << i;
        }
    }
    let decoded = Array.from({ length: picked.length }, (_, i) => Boolean(mask & (1 << i)));
    return [mask, decoded];
}`,pythonCode:`def solve(picked):
    mask = 0
    for i in range(len(picked)):
        if picked[i]:
            mask |= 1 << i
    decoded = [bool(mask & (1 << i)) for i in range(len(picked))]
    return [mask, decoded]`,englishPseudocode:{javascript:`FUNCTION encode and read back a key selection
    For each occupied shelf position, set its bit in the number
    Read each shelf bit to recover the original marks
    Return the number and the recovered marks`,python:`FUNCTION encode and read back a key selection
    For each occupied shelf position, set its bit in the number
    Read each shelf bit to recover the original marks
    Return the number and the recovered marks`},walkthrough:`A sets the ones bit: 1.
B is missing: keep 1.
C sets the fours bit: 5.
Reading bits for 1, 2 and 4 gives true, false, true.`,pythonWalkthrough:`A sets the ones bit: 1.
B is missing: keep 1.
C sets the fours bit: 5.
Reading bits for 1, 2 and 4 gives true, false, true.`,explanation:"Powers of two have distinct single bits. Looking at the same position recovers its original mark.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Number of keys in a selection."},example:`picked = [true, false, true]
Output = [5, [true, false, true]]`}],n=[{args:[[!0,!1,!0]],want:[5,[!0,!1,!0]]},{args:[[!1]],want:[0,[!1]]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
