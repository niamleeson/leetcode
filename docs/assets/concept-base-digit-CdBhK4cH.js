const e=`For a nonnegative integer n below 10,000 and a base from 2 to 10, return the value of the last digit when n is written in that base.

**Examples**

\`\`\`text
n = 14
base = 3
Output = 2
\`\`\`

\`\`\`text
n = 4
base = 2
Output = 0
\`\`\``,t=[{title:"Read the last digit in another base",intuition:"One place in base b holds fewer than b units. Every full group of b moves to the next place.",approach:"Divide by the base and use the remainder as the units digit.",hints:["If the count is exactly one full group, what digit remains?"],code:`function solve(n, base) {
    return n % base;
}`,pythonCode:`def solve(n, base):
    return n % base`,englishPseudocode:{javascript:`FUNCTION read the last digit in another base
    Group the units into full groups of the requested base
    Return the leftover units as the last digit`,python:`FUNCTION read the last digit in another base
    Group the units into full groups of the requested base
    Return the leftover units as the last digit`},walkthrough:`Fourteen units in base three make four full groups of three with two left.
Return 2.`,pythonWalkthrough:`Fourteen units in base three make four full groups of three with two left.
Return 2.`,explanation:"The remainder is always small enough for one digit in that base.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 14
base = 3
Output = 2`}],n=[{args:[14,3],want:2},{args:[4,2],want:0},{args:[0,9],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
