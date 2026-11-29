const e="Return the first price on a nonempty strip of price labels. Prices are small nonnegative integers.\n\n**Examples**\n\n```text\nprices = [4, 7, 2]\nOutput = 4\n```\n\n```text\nprices = [0]\nOutput = 0\n```",t=[{title:"Read the first price",intuition:"Numbering starts at zero, so the first label has position zero.",approach:"Read position zero of the nonempty strip.",hints:["How many labels do you skip before reading the first price?"],code:`function solve(prices) {
    return prices[0];
}`,pythonCode:`def solve(prices):
    return prices[0]`,englishPseudocode:{javascript:`FUNCTION read the first price
    Take the label with no earlier label in the strip
    Return its price`,python:`FUNCTION read the first price
    Take the label with no earlier label in the strip
    Return its price`},walkthrough:`The strip reads [4, 7, 2]. The first label is 4.
Return 4.`,pythonWalkthrough:`The strip reads [4, 7, 2]. The first label is 4.
Return 4.`,explanation:"No earlier label exists at position zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prices = [4, 7, 2]
Output = 4`}],r=[{args:[[4,7,2]],want:4},{args:[[0]],want:0},{args:[[9]],want:9}],i={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,i as default,e as descriptionMarkdown,t as solutions};
