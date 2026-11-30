const t=`seen holds the latest positions for a, b and c, in that order. Return their updated positions after reading ch at i. ch is one of those three letters.

**Examples**

\`\`\`text
seen = [0, 1, 2]
ch = "a"
i = 3
Output = [3, 1, 2]
\`\`\`

\`\`\`text
seen = [-1, -1, -1]
ch = "b"
i = 0
Output = [-1, 0, -1]
\`\`\``,e=[{title:"Replace one letter’s last position",intuition:"A new occurrence makes the old hit of this letter obsolete. The other letters still need their own latest hits.",approach:"Find the entry for the current letter in the three-position table and replace that entry with the new index.",hints:["Which two positions must survive unchanged?"],code:`function solve(seen, ch, i) {
    const slot = { a: 0, b: 1, c: 2 };
    const out = [...seen];
    out[slot[ch]] = i;
    return out;
}`,pythonCode:`def solve(seen, ch, i):
    slot = {"a": 0, "b": 1, "c": 2}
    out = seen.copy()
    out[slot[ch]] = i
    return out`,englishPseudocode:{javascript:`FUNCTION replace one letter’s last position
    Copy the three last positions
    Find the slot for the letter just read
    Replace only that slot with the current index
    Return the updated positions`,python:`FUNCTION replace one letter’s last position
    Copy the three last positions
    Find the slot for the letter just read
    Replace only that slot with the current index
    Return the updated positions`},explanation:"Other letters keep their latest observed positions. A minus-one entry shows which required letter still has no occurrence.",walkthrough:"Begin with a=0, b=1, c=2. Reading a at index 3 updates only the first slot, giving [3,1,2].",pythonWalkthrough:"Begin with a=0, b=1, c=2. Reading a at index 3 updates only the first slot, giving [3,1,2].",example:`seen = [0, 1, 2]
ch = "a"
i = 3
Output = [3, 1, 2]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[[0,1,2],"a",3],want:[3,1,2]},{args:[[-1,-1,-1],"b",0],want:[-1,0,-1]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
