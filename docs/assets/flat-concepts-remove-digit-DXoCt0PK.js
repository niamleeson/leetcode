const e="Return the number shown after removing the rightmost digit of a nonnegative integer below one million. A single digit leaves zero.\n\n**Examples**\n\n```text\nn = 307\nOutput = 30\n```\n\n```text\nn = 8\nOutput = 0\n```",n=[{title:"Remove the units digit",intuition:"Each full group of ten contributes one to the number that remains.",hints:["After removing the last digit of 307, where did the zero go?"],approach:"Divide by ten and keep the whole-number quotient.",code:`function solve(n) {
    return Math.floor(n / 10);
}`,pythonCode:`def solve(n):
    return n // 10`,walkthrough:`307 contains 30 full tens and 7 more units.
The 7 is the digit removed. Return 30.`,pythonWalkthrough:`307 contains 30 full tens and 7 more units.
The 7 is the digit removed. Return 30.`,explanation:"The tens place becomes the new units place, even when it contains zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION remove the units digit
    Keep only complete groups of ten
    Return the number of groups`,python:`FUNCTION remove the units digit
    Keep only complete groups of ten
    Return the number of groups`},example:`n = 307
Output = 30`}],t=[{args:[307],want:30},{args:[8],want:0},{args:[100],want:10}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
