const e="The product, greatest common divisor, and least common multiple of a current slice are supplied as `product`, `common`, and `multiple`. Append the positive integer x and return all three new values in that order. For an empty slice use [1, 0, 1]. Inputs and resulting products fit a signed 32-bit integer.\n\n**Examples**\n\n```text\nproduct = 6\ncommon = 1\nmultiple = 6\nx = 4\nOutput = [24,1,12]\n```\n\n```text\nproduct = 1\ncommon = 0\nmultiple = 1\nx = 8\nOutput = [8,8,8]\n```",t={question:"Why is 0 a convenient initial gcd and 1 a convenient initial lcm?",answer:"gcd(0, x) equals x and lcm(1, x) equals x. The empty state therefore grows into the correct singleton without a separate branch."},n=[{title:"Extend a slice by one factor",intuition:"The old gcd summarizes all common factors. The old lcm summarizes the smallest multiple already covering every old value. Updating either needs just that summary and x.",approach:"Multiply the product by x. Take the gcd of common and x. Divide multiple by gcd(multiple, x) before multiplying by x for the new lcm.",hints:["When the old lcm and x share a factor, would their product count that factor twice?","For 6 and 4, which shared factor should be divided out?"],explanation:"A common divisor after appending x must divide both the old gcd and x. For the lcm, dividing out the gcd removes the shared factors that multiplication would duplicate.",code:`function gcd(a, b) {
    while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
}

function solve(product, common, multiple, x) {
    const nextMultiple = (multiple / gcd(multiple, x)) * x;
    return [product * x, gcd(common, x), nextMultiple];
}`,pythonCode:`from math import gcd

def solve(product, common, multiple, x):
    next_multiple = multiple // gcd(multiple, x) * x
    return [product * x, gcd(common, x), next_multiple]`,englishPseudocode:{javascript:`FUNCTION extend a slice by one factor
    Multiply the old product by the incoming value
    Take the gcd of the old common divisor and the incoming value
    Divide the old multiple by its gcd with the incoming value, then multiply by that value
    Return the three updated summaries`,python:`FUNCTION extend a slice by one factor
    Multiply the old product by the incoming value
    Take the gcd of the old common divisor and the incoming value
    Divide the old multiple by its gcd with the incoming value, then multiply by that value
    Return the three updated summaries`},walkthrough:`1. Start with the summaries [6, 1, 6] for [2, 3]. Appending 4 raises the product to 24 and leaves the gcd at 1.
2. The shared factor of 6 and 4 is 2, so the lcm becomes (6 ÷ 2) × 4 = 12. Return [24, 1, 12].`,pythonWalkthrough:`1. Start with the summaries [6, 1, 6] for [2, 3]. Appending 4 raises the product to 24 and leaves the gcd at 1.
2. The shared factor of 6 and 4 is 2, so the lcm becomes (6 ÷ 2) × 4 = 12. Return [24, 1, 12].`,timeComplexity:"O(log M)",spaceComplexity:"O(1)",variables:{M:"largest input to the gcd operations, or 2 if all inputs are smaller"},example:`product = 6
common = 1
multiple = 6
x = 4
Output = [24,1,12]`}],o=[{args:[6,1,6,4],want:[24,1,12]},{args:[1,0,1,8],want:[8,8,8]},{args:[9,3,3,6],want:[54,3,6]},{args:[1,1,1,1],want:[1,1,1]}],i={descriptionMarkdown:e,designCheck:t,solutions:n,cases:o};export{o as cases,i as default,e as descriptionMarkdown,t as designCheck,n as solutions};
