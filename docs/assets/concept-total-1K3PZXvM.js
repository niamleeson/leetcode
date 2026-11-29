const t="Add all the small nonnegative prices on a strip of labels. An empty strip has total zero.\n\n**Examples**\n\n```text\nprices = [4, 7, 2]\nOutput = 13\n```\n\n```text\nprices = []\nOutput = 0\n```",e=[{title:"Total the prices in order",intuition:"The running total covers exactly the labels read so far.",approach:"Begin at zero and add the price on each label as you read it.",hints:["What total do you have before reading any labels?"],code:`function solve(prices) {
    let total = 0;
    for (const price of prices) {
        total += price;
    }
    return total;
}`,pythonCode:`def solve(prices):
    total = 0
    for price in prices:
        total += price
    return total`,englishPseudocode:{javascript:`FUNCTION total the prices in order
    Begin with a total of zero
    For each label in order:
        Add its price to the running total
    Return the total after the final label`,python:`FUNCTION total the prices in order
    Begin with a total of zero
    For each label in order:
        Add its price to the running total
    Return the total after the final label`},walkthrough:`For [4, 7, 2] the total begins at 0.
Read 4 to reach 4. Read 7 to reach 11. Read 2 to reach 13.
Return 13.`,pythonWalkthrough:`For [4, 7, 2] the total begins at 0.
Read 4 to reach 4. Read 7 to reach 11. Read 2 to reach 13.
Return 13.`,explanation:"After the last label, the running total includes every price. An empty input leaves the starting zero intact.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of price labels"},example:`prices = [4, 7, 2]
Output = 13`}],n=[{args:[[4,7,2]],want:13},{args:[[]],want:0},{args:[[0,2]],want:2}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
