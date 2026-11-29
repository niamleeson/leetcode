const t=`The three slots record counts for a, b and c, in that order. Increase the count for the one observed lowercase letter and return the updated counts.

**Examples**

\`\`\`text
counts = [2, 0, 1]
letter = "b"
Output = [2, 1, 1]
\`\`\`

\`\`\`text
counts = [0, 0, 0]
letter = "a"
Output = [1, 0, 0]
\`\`\``,e=[{args:[[2,0,1],"b"],want:[2,1,1]},{args:[[0,0,0],"a"],want:[1,0,0]}],n=[{title:"Add one sighting to its letter tally",intuition:"One observed letter changes exactly one counter.",approach:"Find the slot assigned to the observed letter. Increase only that slot. Return the updated counts.",hints:["Which slot belongs to b?"],code:`function solve(counts, letter) {
    const slot = "abc".indexOf(letter);
    counts[slot]++;
    return counts;
}`,pythonCode:`def solve(counts, letter):
    slot = "abc".index(letter)
    counts[slot] += 1
    return counts`,englishPseudocode:{javascript:`FUNCTION add one sighting to its letter tally
    Find the slot assigned to the observed letter
    Increase only that slot
    Return the updated counts`,python:`FUNCTION add one sighting to its letter tally
    Find the slot assigned to the observed letter
    Increase only that slot
    Return the updated counts`},walkthrough:`1. Start at [2,0,1] and observe b.
2. The middle slot belongs to b. Increase zero to one and return [2,1,1].`,pythonWalkthrough:`1. Start at [2,0,1] and observe b.
2. The middle slot belongs to b. Increase zero to one and return [2,1,1].`,explanation:"Keeping the same letter-to-slot assignment ensures that later sightings update the same count.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`counts = [2, 0, 1]
letter = "b"
Output = [2, 1, 1]`}],o={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
