const e="Given a positive integer n between 1 and 2 to the power of 31, return the value of its highest set bit. For example, 13 in binary is 1101 and its highest bit has value 8.\n\n**Examples**\n\n```text\nn = 13\nOutput = 8\n```\n\n```text\nn = 8\nOutput = 8\n```\n\n```text\nn = 1\nOutput = 1\n```",t=[{title:"Find the value of the highest set bit",intuition:"The binary place values are 1, 2, 4, 8 and so on. The highest one available is the last that fits inside n.",hints:["Double the place only when the next place still fits."],approach:"Begin at one and keep doubling until the next double would exceed n.",explanation:"A place fits if it is at most n. All later places are larger, so the last fitting one is the leading bit.",code:`function solve(n) {
    let place = 1;
    while (place * 2 <= n) place *= 2;
    return place;
}`,pythonCode:`def solve(n):
    place = 1
    while place * 2 <= n:
        place *= 2
    return place`,englishPseudocode:{javascript:`FUNCTION find the value of the highest set bit
    Start with the smallest binary place, worth one.
    While the next larger place still fits inside the number:
        Move up to that place.
    Return the place value you reached.`,python:`FUNCTION find the value of the highest set bit
    Start with the smallest binary place, worth one.
    While the next larger place still fits inside the number:
        Move up to that place.
    Return the place value you reached.`},walkthrough:"For 13, start at 1. Double to 2, then 4, then 8. The next value, 16, exceeds 13. Return 8.",pythonWalkthrough:"For 13, start at 1. Double to 2, then 4, then 8. The next value, 16, exceeds 13. Return 8.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"input number"},example:`n = 13
Output = 8`}],n=[{args:[13],want:8},{args:[8],want:8},{args:[1],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
