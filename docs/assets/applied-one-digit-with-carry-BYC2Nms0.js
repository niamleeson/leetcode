const t=`Two decimal digits a and b have no incoming carry. Return [digit written, carry forwarded] when adding this single column by hand.

**Examples**

\`\`\`text
a = 6
b = 8
Output = [4, 1]
\`\`\`

\`\`\`text
a = 2
b = 3
Output = [5, 0]
\`\`\``,n=[{title:"Add one pair of decimal digits",intuition:"A decimal column keeps its units digit and passes each full group of ten to the next column.",approach:"Add the two digits. Return the units digit to write and the number of tens to carry.",hints:["Write the units digit even if the sum is exactly ten."],code:`function solve(a, b) {
    const total = a + b;
    return [total % 10, Math.floor(total / 10)];
}`,pythonCode:`def solve(a, b):
    total = a + b
    return [total % 10, total // 10]`,englishPseudocode:{javascript:`FUNCTION Add one pair of decimal digits with a, b
    Add the two digits.
    Return the units digit to write and the number of tens to carry.`,python:`FUNCTION Add one pair of decimal digits with a, b
    Add the two digits.
    Return the units digit to write and the number of tens to carry.`},walkthrough:`1. The two digits total 14.
2. Write 4 in this column and carry 1 to the next. Return [4, 1].`,pythonWalkthrough:`1. The two digits total 14.
2. Write 4 in this column and carry 1 to the next. Return [4, 1].`,explanation:"Repeating this column rule allows digit-by-digit addition even when the whole number cannot be stored directly.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 6
b = 8
Output = [4, 1]`}],e=[{args:[6,8],want:[4,1]},{args:[2,3],want:[5,0]},{args:[9,1],want:[0,1]}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
