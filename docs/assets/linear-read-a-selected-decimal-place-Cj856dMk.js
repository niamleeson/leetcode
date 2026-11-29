const e=`num is between 0 and 99. place is 1 for the ones or 10 for the tens. Return the digit at that place.

**Examples**

\`\`\`text
num = 43
place = 10
Output = 4
\`\`\`

\`\`\`text
num = 3
place = 10
Output = 0
\`\`\``,t=[{title:"Read a selected decimal place",intuition:"Discard digits to the right of the requested place, then keep the last digit that remains.",approach:"Divide by the place value, discard any fractional part, then take the ones digit.",hints:["After dropping the ones from 43, what remains?"],code:`function solve(num, place) {
    return Math.floor(num / place) % 10;
}`,pythonCode:`def solve(num, place):
    return (num // place) % 10`,englishPseudocode:{javascript:`FUNCTION read a selected decimal place
    Drop the places to the right of the requested digit
    Return the last digit that remains`,python:`FUNCTION read a selected decimal place
    Drop the places to the right of the requested digit
    Return the last digit that remains`},walkthrough:`1. For 43 at place 10, dropping ones leaves 4.
2. Its final digit is 4.
3. Return 4.`,pythonWalkthrough:`1. For 43 at place 10, dropping ones leaves 4.
2. Its final digit is 4.
3. Return 4.`,explanation:"Numbers less than ten have zero tens, so the same rule handles them.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`num = 43
place = 10
Output = 4`}],n=[{args:[43,10],want:4},{args:[3,10],want:0},{args:[43,1],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
