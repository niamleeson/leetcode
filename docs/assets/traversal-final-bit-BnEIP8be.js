const e="Walk a bit array ending in 0. Return whether its last character uses only the last bit.\n\n**Examples**\n\n```text\nbits = [0, 1, 0]\nOutput = false\n```\n\n```text\nbits = [1, 0, 0]\nOutput = true\n```",t=[{title:"Decide where the final character begins",intuition:"Ending on the last bit leaves it as a one-bit character. Jumping over it means a two-bit character consumed it.",approach:"Decode whole characters while the cursor is before the final slot, then compare the resulting cursor with that slot.",hints:["What does jumping past the final index tell you about that final zero?"],code:`function isOneBitCharacter(bits) {
    let i = 0;
    const last = bits.length - 1;
    while (i < last) {
        if (bits[i] === 0) i++;
        else i += 2;
    }
    return i === last;
}`,pythonCode:`class Solution:
    def isOneBitCharacter(self, bits):
        i = 0
        last = len(bits) - 1
        while i < last:
            if bits[i] == 0:
                i += 1
            else:
                i += 2
        return i == last`,englishPseudocode:{javascript:`FUNCTION decide where the final character begins
    Begin at the first character boundary
    While that boundary is before the last bit
        Advance one slot for a zero leader and two for a one leader
    Return whether the cursor landed exactly on the last bit`,python:`FUNCTION decide where the final character begins
    Begin at the first character boundary
    While that boundary is before the last bit
        Advance one slot for a zero leader and two for a one leader
    Return whether the cursor landed exactly on the last bit`},explanation:"The last zero has two possible roles. Landing on it makes it a leader. Jumping past it makes it the second bit of the preceding character.",walkthrough:"For [0,1,0], start at 0 and step one to 1. The 1 at index 1 consumes indices 1 and 2, landing at 3. The last index was 2, so return false.",pythonWalkthrough:"For [0,1,0], start at 0 and step one to 1. The 1 at index 1 consumes indices 1 and 2, landing at 3. The last index was 2, so return false.",example:`bits = [0, 1, 0]
Output = false`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of bits"}}],n=[{args:[[0,1,0]],want:!1},{args:[[1,0,0]],want:!0},{args:[[0]],want:!0}],a="isOneBitCharacter",i={descriptionMarkdown:e,solutions:t,cases:n,entryPoint:a};export{n as cases,i as default,e as descriptionMarkdown,a as entryPoint,t as solutions};
