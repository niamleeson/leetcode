const t=`Two reverse-order digit lists provide one decimal digit apiece. Given those digits and the incoming carry (0 or 1), return [result digit, next carry].

**Examples**

\`\`\`text
a = 8
b = 7
carry = 1
Output = [6, 1]
\`\`\`

\`\`\`text
a = 2
b = 3
carry = 0
Output = [5, 0]
\`\`\``,n=[{title:"Add one digit column",intuition:"Decimal place value lets each result node hold just one digit.",approach:"Divide the total by ten to carry and retain its remainder to write.",hints:["Separate a column total into tens and units."],code:`function solve(a, b, carry) {
    let total = (a + b) + carry;
    return [total % 10, Math.floor((total) / (10))];
}`,pythonCode:`def solve(a, b, carry):
    total = a + b + carry
    return [total % 10, total // 10]`,englishPseudocode:{javascript:`FUNCTION add one digit column
    Combine the two digits and the incoming carry
    Keep the units digit for this node
    Carry the tens digit to the next node
    Return both parts`,python:`FUNCTION add one digit column
    Combine the two digits and the incoming carry
    Keep the units digit for this node
    Carry the tens digit to the next node
    Return both parts`},walkthrough:`1. Digits 8 and 7 plus incoming carry 1 total 16.
2. Write the units digit 6 and carry 1.
3. Return [6,1].`,pythonWalkthrough:`1. Digits 8 and 7 plus incoming carry 1 total 16.
2. Write the units digit 6 and carry 1.
3. Return [6,1].`,explanation:"A final nonzero carry requires its own node even after both input chains end.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 8
b = 7
carry = 1
Output = [6, 1]`}],e=[{args:[8,7,1],want:[6,1]},{args:[2,3,0],want:[5,0]}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
