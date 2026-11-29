const t=`Return the eight-switch mask after flipping switch bit once. A lit switch turns off and an unlit switch turns on. Use integers from 0 to 255 and bit positions 0 through 7.

**Examples**

\`\`\`text
mask = 10
bit = 1
Output = 8
\`\`\`

\`\`\`text
mask = 8
bit = 1
Output = 10
\`\`\``,e=[{title:"Toggle one switch",intuition:"An exclusive-or with a single lit bit changes exactly that one switch.",approach:"Make a one-bit mask at the target position and apply exclusive-or to the saved switches.",hints:["What should happen when the switch was already on?"],code:`function solve(mask, bit) {
    return mask ^ (1 << bit);
}`,pythonCode:`def solve(mask, bit):
    return mask ^ (1 << bit)`,englishPseudocode:{javascript:`FUNCTION toggle one switch
    Make a switch mask containing only the selected position
    Flip that switch and return the updated mask`,python:`FUNCTION toggle one switch
    Make a switch mask containing only the selected position
    Flip that switch and return the updated mask`},walkthrough:`Start at 10, binary 1010.
To toggle bit 1 use 0010. The lit switch becomes dark, giving 1000.
Return 8.`,pythonWalkthrough:`Start at 10, binary 1010.
To toggle bit 1 use 0010. The lit switch becomes dark, giving 1000.
Return 8.`,explanation:"Exclusive-or with zero preserves every other position. Exclusive-or with one flips the selected position.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`mask = 10
bit = 1
Output = 8`}],n=[{args:[10,1],want:8},{args:[8,1],want:10},{args:[0,7],want:128}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
