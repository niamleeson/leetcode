const t=`The destination is a valid index in slots. Replace the entry at that exact destination with value and return the updated row.

**Examples**

\`\`\`text
slots = [4, 0, 7]
destination = 1
value = 8
Output = [4, 8, 7]
\`\`\`

\`\`\`text
slots = [0]
destination = 0
value = 2
Output = [2]
\`\`\``,e=[{args:[[4,0,7],1,8],want:[4,8,7]},{args:[[0],0,2],want:[2]}],n=[{title:"Deliver one value to its named slot",intuition:"A destination can point anywhere, even when earlier slots are already filled.",approach:"Use the supplied destination to locate the correct slot. Put the value there. Return the updated row.",hints:["Does the destination depend on where the previous value went?"],code:`function solve(slots, destination, value) {
    slots[destination] = value;
    return slots;
}`,pythonCode:`def solve(slots, destination, value):
    slots[destination] = value
    return slots`,englishPseudocode:{javascript:`FUNCTION deliver one value to its named slot
    Use the supplied destination to locate the correct slot
    Put the value there
    Return the updated row`,python:`FUNCTION deliver one value to its named slot
    Use the supplied destination to locate the correct slot
    Put the value there
    Return the updated row`},walkthrough:`1. Start with [4,0,7], destination 1 and value 8.
2. Only the middle slot changes. Return [4,8,7].`,pythonWalkthrough:`1. Start with [4,0,7], destination 1 and value 8.
2. Only the middle slot changes. Return [4,8,7].`,explanation:"Reading the destination directly also works for deliveries that arrive out of order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slots = [4, 0, 7]
destination = 1
value = 8
Output = [4, 8, 7]`}],o={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
