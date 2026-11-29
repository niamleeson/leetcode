const e="The positive integer place is a power of two, at most 2 to the power of 31. Return a number with a one in every binary position below that place and zeros everywhere else.\n\n**Examples**\n\n```text\nplace = 8\nOutput = 7\n```\n\n```text\nplace = 1\nOutput = 0\n```\n\n```text\nplace = 16\nOutput = 15\n```",t=[{title:"Set every position below a single lit bit",intuition:"The number just before a power of two has only low ones.",hints:["Subtracting one borrows across all of the trailing zeros."],approach:"Return the preceding value.",explanation:"In binary a power of two is a one followed by zeros. Subtracting one turns its leading one off and all those trailing zeros on.",code:`function solve(place) {
    return place - 1;
}`,pythonCode:`def solve(place):
    return place - 1`,englishPseudocode:{javascript:`FUNCTION set every position below a single lit bit
    Take away one from the power of two.
    Return the resulting mask of lower positions.`,python:`FUNCTION set every position below a single lit bit
    Take away one from the power of two.
    Return the resulting mask of lower positions.`},walkthrough:"The place value 8 is binary 1000. Its predecessor is 0111. These are exactly the three lower positions, so return 7.",pythonWalkthrough:"The place value 8 is binary 1000. Its predecessor is 0111. These are exactly the three lower positions, so return 7.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`place = 8
Output = 7`}],o=[{args:[8],want:7},{args:[1],want:0},{args:[16],want:15}],n={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
