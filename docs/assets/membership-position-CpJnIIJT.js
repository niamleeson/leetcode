const e=`Given a list of distinct earlier prices, build a price-to-position map and return the position of wanted, or −1 if absent. Position zero is a valid answer.

**Examples**

\`\`\`text
prices = [8, 3]
wanted = 8
Output = 0
\`\`\`

\`\`\`text
prices = [8, 3]
wanted = 3
Output = 1
\`\`\``,i=[{title:"Remember where one earlier value occurred",intuition:"A set could only confirm that a price was present. A map can also tell you where it occurred.",hints:["If the stored index is zero, how can you distinguish it from an absent price?"],approach:"Store a position under each price, then check for the requested key and read its saved position.",code:`function solve(prices, wanted) {
    const positions = new Map();
    for (let i = 0; i < prices.length; i++) {
        positions.set(prices[i], i);
    }
    if (positions.has(wanted)) return positions.get(wanted);
    return -1;
}`,pythonCode:`def solve(prices, wanted):
    positions = {}
    for i, price in enumerate(prices):
        positions[price] = i
    return positions.get(wanted, -1)`,englishPseudocode:{javascript:`FUNCTION look up an earlier position
    For each prior price and position:
        Save the position under the price
    Return its saved position if available, otherwise return minus one`,python:`FUNCTION look up an earlier position
    For each prior price and position:
        Save the position under the price
    Return its saved position if available, otherwise return minus one`},walkthrough:"Read prices [8, 3]. Save 8 → 0 and 3 → 1. Ask for price 8. The key exists and its stored position is 0, so return 0.",pythonWalkthrough:"Read prices [8, 3]. Save 8 → 0 and 3 → 1. Ask for price 8. The key exists and its stored position is 0, so return 0.",explanation:"The input prices are distinct. Each key refers to its one original position. The lookup uses the price as key and returns the position as value.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of earlier prices"},example:`prices = [8, 3]
wanted = 8
Output = 0`}],n=[{args:[[8,3],8],want:0},{args:[[8,3],3],want:1},{args:[[8,3],5],want:-1}],t={descriptionMarkdown:e,solutions:i,cases:n};export{n as cases,t as default,e as descriptionMarkdown,i as solutions};
