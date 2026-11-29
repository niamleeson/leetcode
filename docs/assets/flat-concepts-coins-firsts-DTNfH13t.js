const e=`Coin values a and b are coprime integers between 2 and 20. For each remainder from zero to a−1, return the smallest payable amount in that class, using unlimited copies.

**Examples**

\`\`\`text
a = 3
b = 5
Output = [0, 10, 5]
\`\`\`

\`\`\`text
a = 2
b = 3
Output = [0, 3]
\`\`\``,t=[{title:"List the smallest payable total in each remainder class",intuition:"Adding a does not change the class. Multiples of b visit all classes before repeating one.",hints:["Why would adding another coin of value a ever make a representative smaller?"],approach:"Group the first a multiples of b by remainder.",code:`function solve(a, b) {
    const first = Array(a);
    for (let k = 0; k < a; k++) {
        const amount = k * b;
        first[amount % a] = amount;
    }
    return first;
}`,pythonCode:`def solve(a, b):
    first = [0] * a
    for k in range(a):
        amount = k * b
        first[amount % a] = amount
    return first`,walkthrough:`For coins 3 and 5, the multiples are 0, 5 and 10.
They fill slots 0, 2 and 1 respectively. Read in slot order to get [0, 10, 5].`,pythonWalkthrough:`For coins 3 and 5, the multiples are 0, 5 and 10.
They fill slots 0, 2 and 1 respectively. Read in slot order to get [0, 10, 5].`,explanation:"Because the coins are coprime, two of these multiples cannot share a slot. Every later amount in that class is at least the saved value.",timeComplexity:"O(A)",spaceComplexity:"O(A)",variables:{A:"value of the first coin and number of remainder classes"},englishPseudocode:{javascript:`FUNCTION list the smallest payable total in each remainder class
    Reserve one slot for each remainder
    Visit the first multiples of the second coin, starting with zero
        Save each multiple in its remainder slot
    Return the slots in remainder order`,python:`FUNCTION list the smallest payable total in each remainder class
    Reserve one slot for each remainder
    Visit the first multiples of the second coin, starting with zero
        Save each multiple in its remainder slot
    Return the slots in remainder order`},example:`a = 3
b = 5
Output = [0, 10, 5]`}],n=[{args:[3,5],want:[0,10,5]},{args:[2,3],want:[0,3]},{args:[4,3],want:[0,9,6,3]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
