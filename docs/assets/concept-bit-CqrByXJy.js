const t=`A nonnegative integer below 256 stores eight switches. Bit zero is the rightmost switch. Return whether switch bit is on, where bit is between 0 and 7.

**Examples**

\`\`\`text
mask = 10
bit = 1
Output = true
\`\`\`

\`\`\`text
mask = 10
bit = 2
Output = false
\`\`\``,e=[{title:"Read one switch",intuition:"Moving the requested switch to the units position makes it easy to inspect.",approach:"Shift the requested position to the right edge and inspect that single bit.",hints:["What value isolates the rightmost switch?"],code:`function solve(mask, bit) {
    return ((mask >> bit) & 1) === 1;
}`,pythonCode:`def solve(mask, bit):
    return ((mask >> bit) & 1) == 1`,englishPseudocode:{javascript:`FUNCTION read one switch
    Move the requested switch to the rightmost position
    Ignore every other switch
    Return whether the selected switch is on`,python:`FUNCTION read one switch
    Move the requested switch to the rightmost position
    Ignore every other switch
    Return whether the selected switch is on`},walkthrough:`The mask 10 is binary 1010. Read bit 1.
Moving it right once gives 0101.
The rightmost switch is on. Return true.`,pythonWalkthrough:`The mask 10 is binary 1010. Read bit 1.
Moving it right once gives 0101.
The rightmost switch is on. Return true.`,explanation:"Bits originally to its left are ignored when the final mask keeps only the units bit.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`mask = 10
bit = 1
Output = true`}],i=[{args:[10,1],want:!0},{args:[10,2],want:!1},{args:[128,7],want:!0}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
