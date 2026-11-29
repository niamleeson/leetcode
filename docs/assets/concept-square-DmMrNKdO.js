const e="A point lies at [x, 0] and the starting point is [0, 0]. Return the square of their distance. Coordinates are integers from −100 to 100.\n\n**Examples**\n\n```text\nx = -3\nOutput = 9\n```\n\n```text\nx = 0\nOutput = 0\n```",t=[{title:"Measure a squared horizontal gap",intuition:"Squaring a distance preserves the order of nonnegative distances and removes any sign.",approach:"Multiply the horizontal coordinate by itself to obtain the squared distance to the origin.",hints:["Do points at −3 and 3 have different distances from zero?"],code:`function solve(x) {
    return x * x;
}`,pythonCode:`def solve(x):
    return x * x`,englishPseudocode:{javascript:`FUNCTION measure a squared horizontal gap
    Find the horizontal gap to the origin
    Return that distance multiplied by itself`,python:`FUNCTION measure a squared horizontal gap
    Find the horizontal gap to the origin
    Return that distance multiplied by itself`},walkthrough:`The point is at −3, three units from zero.
Three times three gives 9. Return 9.`,pythonWalkthrough:`The point is at −3, three units from zero.
Three times three gives 9. Return 9.`,explanation:"Squaring gives the same value on either side of the origin at equal distances.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = -3
Output = 9`}],n=[{args:[-3],want:9},{args:[0],want:0},{args:[5],want:25}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
