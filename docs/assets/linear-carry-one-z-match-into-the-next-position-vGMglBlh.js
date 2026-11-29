const e=`A known prefix-match box covers text positions left through right, inclusive. pos is inside the box to the right of left. mirror is the already-computed prefix-match length at pos − left. Return the number of matching letters guaranteed at pos without reading beyond right.

**Examples**

\`\`\`text
left = 2
right = 5
pos = 4
mirror = 3
Output = 2
\`\`\`

\`\`\`text
left = 1
right = 6
pos = 2
mirror = 1
Output = 1
\`\`\``,t=[{title:"Carry one Z match into the next position",intuition:"The box copies the beginning of the word, so a previously measured match can be reused only up to the box end.",approach:"Measure how many box positions remain including pos and cap the mirrored match at that length.",hints:["If the mirror says five letters but only two remain inside the box, how many are guaranteed?"],code:`function solve(left, right, pos, mirror) {
    const inside = right - pos + 1;
    return Math.min(mirror, inside);
}`,pythonCode:`def solve(left, right, pos, mirror):
    inside = right - pos + 1
    return min(mirror, inside)`,englishPseudocode:{javascript:`FUNCTION carry one z match into the next position
    Count the places still inside the known matching box from the chosen position
    Return the shorter of the mirrored match and the space remaining inside the box`,python:`FUNCTION carry one z match into the next position
    Count the places still inside the known matching box from the chosen position
    Return the shorter of the mirrored match and the space remaining inside the box`},walkthrough:`1. For box [2, 5], pos 4 and mirror 3, only positions 4 and 5 are inside.
2. Two letters are guaranteed from the three-letter mirror, so return 2.`,pythonWalkthrough:`1. For box [2, 5], pos 4 and mirror 3, only positions 4 and 5 are inside.
2. Two letters are guaranteed from the three-letter mirror, so return 2.`,explanation:"Reaching the box edge leaves later letters unknown. A Z-algorithm scan can compare those remaining letters directly.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 5
pos = 4
mirror = 3
Output = 2`}],n=[{args:[2,5,4,3],want:2},{args:[1,6,2,1],want:1},{args:[0,3,3,0],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
