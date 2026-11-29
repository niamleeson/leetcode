const e=`Given two nonempty equal-length bit rows, return a list of ordered OR/XOR updates that transforms bits into target, or null if impossible. Use the first lit target switch as your permanent helper. If it starts dark, light it with the first lit source switch. Then fix differing slots from left to right. Each update is [helper, slot].

**Examples**

\`\`\`text
bits = [1, 0, 0]
target = [0, 1, 1]
Output = [[0, 1], [1, 0], [1, 2]]
\`\`\`

\`\`\`text
bits = [0, 0]
target = [0, 1]
Output = null
\`\`\``,t=[{args:[[1,0,0],[0,1,1]],want:[[0,1],[1,0],[1,2]]},{args:[[0,0],[0,1]],want:null}],n=[{title:"Transform a whole switch row with one permanent helper",intuition:"Keeping one target light on makes every other position independently flippable. An all-dark row stays dark, and a row with a light cannot lose its last one.",approach:"Locate the first light in each row. If either row is entirely dark. If the target helper is dark in the source. For each position that still differs from the target. Return the operations.",hints:["Once the permanent helper is on, can any later update disturb a switch you already fixed?"],code:`function solve(bits, target) {
    const helper = bits.indexOf(1);
    const anchor = target.indexOf(1);
    if (helper === -1 || anchor === -1) return helper === anchor ? [] : null;
    const ops = [];
    if (bits[anchor] === 0) {
        ops.push([helper, anchor]);
        bits[anchor] = 1;
    }
    for (let i = 0; i < bits.length; i++) {
        if (bits[i] !== target[i]) ops.push([anchor, i]);
    }
    return ops;
}`,pythonCode:`def solve(bits, target):
    helper = next((i for i, bit in enumerate(bits) if bit == 1), -1)
    anchor = next((i for i, bit in enumerate(target) if bit == 1), -1)
    if helper == -1 or anchor == -1:
        return [] if helper == anchor else None
    ops = []
    if bits[anchor] == 0:
        ops.append([helper, anchor])
        bits[anchor] = 1
    for i in range(len(bits)):
        if bits[i] != target[i]:
            ops.append([anchor, i])
    return ops`,englishPseudocode:{javascript:`FUNCTION transform a whole switch row with one permanent helper
    Locate the first light in each row
    If either row is entirely dark:
        Return no updates when both are dark, or report impossibility otherwise
    If the target helper is dark in the source:
        Turn it on with the source light and record the operation
    For each position that still differs from the target:
        Use the permanent helper to flip only that position and record the operation
    Return the operations`,python:`FUNCTION transform a whole switch row with one permanent helper
    Locate the first light in each row
    If either row is entirely dark:
        Return no updates when both are dark, or report impossibility otherwise
    If the target helper is dark in the source:
        Turn it on with the source light and record the operation
    For each position that still differs from the target:
        Use the permanent helper to flip only that position and record the operation
    Return the operations`},walkthrough:`1. To transform [1,0,0] into [0,1,1], the permanent helper must be slot 1. Use (0,1) to turn it on: [1,1,0].
2. Slot 0 should be dark. Use (1,0) to reach [0,1,0]. Slot 1 already agrees.
3. Slot 2 should be lit. Use (1,2) to reach [0,1,1]. Return [[0,1],[1,0],[1,2]].`,pythonWalkthrough:`1. To transform [1,0,0] into [0,1,1], the permanent helper must be slot 1. Use (0,1) to turn it on: [1,1,0].
2. Slot 0 should be dark. Use (1,0) to reach [0,1,0]. Slot 1 already agrees.
3. Slot 2 should be lit. Use (1,2) to reach [0,1,1]. Return [[0,1],[1,0],[1,2]].`,explanation:"Each final update changes one mismatched slot and preserves the helper. Recording later flips is enough: each slot is inspected only once and earlier mismatches never affect later tests.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of switches; space includes the returned operations"},example:`bits = [1, 0, 0]
target = [0, 1, 1]
Output = [[0, 1], [1, 0], [1, 2]]`}],r={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
