const t=`Each entry of slots is a valid index in that same array. Begin at i, read the stored index, then return the value stored at that second index.

**Examples**

\`\`\`text
slots = [2, 0, 1]
i = 0
Output = 1
\`\`\`

\`\`\`text
slots = [2, 0, 1]
i = 2
Output = 0
\`\`\``,e=[{title:"Use one value as the next index",intuition:"The first read tells you where to look. Only the second read gives the requested answer.",approach:"Read the index stored at the starting slot, then use it to read the destination value.",hints:["What do you know after just the first lookup?"],code:`function solve(slots, i) {
    const next = slots[i];
    return slots[next];
}`,pythonCode:`def solve(slots, i):
    nxt = slots[i]
    return slots[nxt]`,englishPseudocode:{javascript:`FUNCTION use one value as the next index
    Read the destination written in the starting slot
    Read and return the value at that destination`,python:`FUNCTION use one value as the next index
    Read the destination written in the starting slot
    Read and return the value at that destination`},explanation:"The two reads can lead to different numbers. The first identifies a location and the second supplies its contents.",walkthrough:"In [2,0,1] start at slot 0. Slot 0 gives index 2. Slot 2 contains 1. Return 1.",pythonWalkthrough:"In [2,0,1] start at slot 0. Slot 0 gives index 2. Slot 2 contains 1. Return 1.",example:`slots = [2, 0, 1]
i = 0
Output = 1`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[[2,0,1],0],want:1},{args:[[2,0,1],2],want:0},{args:[[0],0],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
