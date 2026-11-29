const t=`Digits arrive in linked-list visit order, least significant first. Return the digits of their sum in the same order. Each input is nonempty and has no redundant most-significant zero.

**Examples**

\`\`\`text
a = [9, 9]
b = [2]
Output = [1, 0, 1]
\`\`\`

\`\`\`text
a = [0]
b = [0]
Output = [0]
\`\`\``,n=[{title:"Add two complete digit chains",intuition:"Each column fully settles one digit of the answer before moving to the next.",approach:"Sum matching low-order digits with the carry, recording one settled digit before advancing.",hints:["Visit matching digit positions, allowing zero for an exhausted chain."],code:`function solve(a, b) {
    const out = [];
    let carry = 0;
    for (let i = 0; i < a.length || i < b.length || carry; i++) {
        const total = (a[i] ?? 0) + (b[i] ?? 0) + carry;
        out.push(total % 10);
        carry = Math.floor(total / 10);
    }
    return out;
}`,pythonCode:`def solve(a, b):
    out = []
    i = carry = 0
    while i < len(a) or i < len(b) or carry:
        total = (a[i] if i < len(a) else 0) + (b[i] if i < len(b) else 0) + carry
        carry, digit = divmod(total, 10)
        out.append(digit)
        i += 1
    return out`,englishPseudocode:{javascript:`FUNCTION add two complete digit chains
    Visit matching digit positions, allowing zero for an exhausted chain.
        Add both digits and the incoming carry.
        Save the units digit and send the tens part ahead.
    Emit a final carry if needed, then return the output digits.`,python:`FUNCTION add two complete digit chains
    Visit matching digit positions, allowing zero for an exhausted chain.
        Add both digits and the incoming carry.
        Save the units digit and send the tens part ahead.
    Emit a final carry if needed, then return the output digits.`},walkthrough:`1. For [9, 9] and [2], the units total is 11. Save 1, carry 1.
2. The tens total is 10. Save 0, carry 1. The remaining carry gives 1. Return [1, 0, 1].`,pythonWalkthrough:`1. For [9, 9] and [2], the units total is 11. Save 1, carry 1.
2. The tens total is 10. Save 0, carry 1. The remaining carry gives 1. Return [1, 0, 1].`,explanation:"A carry can extend the output by one position even after both input chains have ended.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Length of the longer input plus one possible carry digit."},example:`a = [9, 9]
b = [2]
Output = [1, 0, 1]`}],i=[{args:[[9,9],[2]],want:[1,0,1]},{args:[[0],[0]],want:[0]}],e={descriptionMarkdown:t,solutions:n,cases:i};export{i as cases,e as default,t as descriptionMarkdown,n as solutions};
