const e=`Two nonempty binary strings current and target have the same length. A move raises a single 0 to 1, or clears an adjacent 11 to 00. Return the minimum moves to transform current into target, or −1 if impossible.

**Examples**

\`\`\`text
current = "101"
target = "000"
Output = 4
\`\`\`

\`\`\`text
current = "1"
target = "0"
Output = -1
\`\`\``,t=[{title:"Repair a full strip from its first mismatch",intuition:"Pair the first unavoidable clear with the right neighbor when possible. It may also fix the next bit while leaving the finished prefix untouched.",approach:"Keep a working row and a move count. Walk left to right. Leave a bit that already matches alone. Raise a zero that needs to become one. To clear a one with a neighbor ahead, first raise that neighbor if necessary, then clear both. Remember the changed neighbor for the next step. At the last position, use the previous neighbor and restore it in two moves. A lone one cannot be cleared. Return the accumulated cost.",hints:["Pair the first unavoidable clear with the right neighbor when possible. It may also fix the next bit while leaving the finished prefix untouched."],code:`function solve(current, target) {
    const bits = [...current];
    let moves = 0;
    for (let i = 0; i < bits.length; i++) {
        if (bits[i] === target[i]) continue;
        if (bits[i] === "0") moves++;
        else if (i + 1 < bits.length) {
            moves += bits[i + 1] === "1" ? 1 : 2;
            bits[i + 1] = "0";
        } else {
            if (bits.length === 1) return -1;
            moves += 2;
        }
    }
    return moves;
}`,pythonCode:`def solve(current, target):
    bits = list(current)
    moves = 0
    for i, bit in enumerate(bits):
        if bit == target[i]:
            continue
        if bit == "0":
            moves += 1
        elif i + 1 < len(bits):
            moves += 1 if bits[i + 1] == "1" else 2
            bits[i + 1] = "0"
        else:
            if len(bits) == 1:
                return -1
            moves += 2
    return moves`,englishPseudocode:{javascript:`FUNCTION Repair a full strip from its first mismatch
    Keep a working row and a move count. Walk left to right.
        Leave a bit that already matches alone.
        Raise a zero that needs to become one.
        To clear a one with a neighbor ahead, first raise that neighbor if necessary, then clear both. Remember the changed neighbor for the next step.
        At the last position, use the previous neighbor and restore it in two moves. A lone one cannot be cleared.
    Return the accumulated cost.`,python:`FUNCTION Repair a full strip from its first mismatch
    Keep a working row and a move count. Walk left to right.
        Leave a bit that already matches alone.
        Raise a zero that needs to become one.
        To clear a one with a neighbor ahead, first raise that neighbor if necessary, then clear both. Remember the changed neighbor for the next step.
        At the last position, use the previous neighbor and restore it in two moves. A lone one cannot be cleared.
    Return the accumulated cost.`},walkthrough:`1. Compare 101 with 000. The first 1 must clear. Raise the middle 0, then clear the first pair. The row is 001 after two moves.
2. The middle bit already matches. At the last bit, raise the middle bit then clear the final pair.
3. The result is 000 after four moves.`,pythonWalkthrough:`1. Compare 101 with 000. The first 1 must clear. Raise the middle 0, then clear the first pair. The row is 001 after two moves.
2. The middle bit already matches. At the last bit, raise the middle bit then clear the final pair.
3. The result is 000 after four moves.`,explanation:"Clearing a one with its left neighbor costs two moves to preserve that already-correct neighbor. When the right neighbor is one, clearing both costs one and restoring it later, if needed, costs one. When the right neighbor is zero, preparing it and clearing both costs two and leaves its original value. Using the right neighbor is therefore never worse. At the last position, only the left-neighbor repair remains.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of bits in each row"},example:`current = "101"
target = "000"
Output = 4`}],n=[{args:["101","000"],want:4},{args:["1","0"],want:-1},{args:["0","0"],want:0},{args:["0","1"],want:1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
