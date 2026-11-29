const t=`You have x red tiles and y blue tiles. Both counts are nonnegative. Place as many tiles as possible in a row with neighboring colors different. Return the maximum number of tiles.

**Examples**

\`\`\`text
x = 5
y = 2
Output = 5
\`\`\`

\`\`\`text
x = 2
y = 2
Output = 4
\`\`\``,e=[{title:"Count tiles that can alternate",intuition:"Each tile of the scarcer color can be paired with the other color. At most one surplus tile can occupy an end.",hints:["With two blue tiles, how many separate places can red tiles occupy?"],approach:"Count complete red-blue pairs and add one if a surplus tile exists.",explanation:"Grouping AA and BB acts like alternating the two colors. Neutral blocks can be handled after this limit is understood.",code:`function solve(x, y) {
    const pairs = Math.min(x, y);
    if (x === y) return 2 * pairs;
    return 2 * pairs + 1;
}`,pythonCode:`def solve(x, y):
    pairs = min(x, y)
    if x == y:
        return 2 * pairs
    return 2 * pairs + 1`,englishPseudocode:{javascript:`FUNCTION count tiles that can alternate
    Match the colors in pairs until the smaller supply runs out.
    If both supplies run out together, return the size of those pairs.
    Otherwise include one extra tile at an end.`,python:`FUNCTION count tiles that can alternate
    Match the colors in pairs until the smaller supply runs out.
    If both supplies run out together, return the size of those pairs.
    Otherwise include one extra tile at an end.`},walkthrough:`Five reds and two blues form two pairs.
Place one extra red at the start to get red-blue-red-blue-red.
An additional red would touch red. Return 5.`,pythonWalkthrough:`Five reds and two blues form two pairs.
Place one extra red at the start to get red-blue-red-blue-red.
An additional red would touch red. Return 5.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = 5
y = 2
Output = 5`}],n=[{args:[5,2],want:5},{args:[2,2],want:4},{args:[0,4],want:1},{args:[0,0],want:0}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
