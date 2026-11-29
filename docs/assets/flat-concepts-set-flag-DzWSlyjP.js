const e=`An eight-bit mask marks which keys you hold. Return the mask after adding key slot, even if you already have it. Slot zero is the rightmost bit.

**Examples**

\`\`\`text
mask = 1
slot = 2
Output = 5
\`\`\`

\`\`\`text
mask = 5
slot = 2
Output = 5
\`\`\``,t=[{title:"Add one key to a mask",intuition:"Setting a bit leaves every other key unchanged and keeps an already owned key.",hints:["Would toggling an already owned key preserve your inventory?"],approach:"Use bitwise union to add the one-key mask.",code:`function solve(mask, slot) {
    return mask | (1 << slot);
}`,pythonCode:`def solve(mask, slot):
    return mask | (1 << slot)`,walkthrough:`Mask 1 holds slot 0. Add slot 2 using mask 4.
Now slots 0 and 2 are set. Return 5.`,pythonWalkthrough:`Mask 1 holds slot 0. Add slot 2 using mask 4.
Now slots 0 and 2 are set. Return 5.`,explanation:"Union with a set containing an existing member does not remove the member.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION add one key to a mask
    Build a mask for the single requested key
    Set that position without clearing any previous key
    Return the updated mask`,python:`FUNCTION add one key to a mask
    Build a mask for the single requested key
    Set that position without clearing any previous key
    Return the updated mask`},example:`mask = 1
slot = 2
Output = 5`}],n=[{args:[1,2],want:5},{args:[5,2],want:5},{args:[0,7],want:128}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
