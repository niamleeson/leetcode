const t="A locker number is a nonnegative integer below one million. Return its rightmost decimal digit.\n\n**Examples**\n\n```text\nn = 307\nOutput = 7\n```\n\n```text\nn = 40\nOutput = 0\n```",e=[{title:"Read the last digit",intuition:"Whole groups of ten do not affect the units digit.",approach:"Divide the locker number into whole tens and return the remainder.",hints:["Which part of a number is left after removing all complete tens?"],code:`function solve(n) {
    return n % 10;
}`,pythonCode:`def solve(n):
    return n % 10`,englishPseudocode:{javascript:`FUNCTION read the last digit
    Discard the complete groups of ten
    Return the leftover units`,python:`FUNCTION read the last digit
    Discard the complete groups of ten
    Return the leftover units`},walkthrough:`For locker 307, thirty groups of ten use 300 units.
Seven units remain.
Return 7.`,pythonWalkthrough:`For locker 307, thirty groups of ten use 300 units.
Seven units remain.
Return 7.`,explanation:"Any digit to the left of the units position contributes a multiple of ten and vanishes from the remainder.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 307
Output = 7`}],n=[{args:[307],want:7},{args:[40],want:0},{args:[0],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
