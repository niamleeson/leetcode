const t="Three booths at distinct [x,y] grid coordinates must all be connected by cables. Each cable costs its horizontal plus vertical distance. Booths 0 and 1 must share a direct cable. Return the lowest total cost.\n\n**Examples**\n\n```text\nbooths = [[0, 0], [4, 0], [1, 1]]\nOutput = 6\n```\n\n```text\nbooths = [[0, 0], [2, 0], [1, 1]]\nOutput = 4\n```\n\n```text\nbooths = [[4, 0], [1, 0], [1, -2]]\nOutput = 5\n```",o=[{title:"Three festival booths",intuition:"Pay for the required connection first. There is only one booth left, and either endpoint of that first cable can connect it to the group.",approach:"Pay for the required cable. Compute the cost from each of its endpoints to the last booth and choose the cheaper connection.",hints:["After the required cable is in place, which two options would connect the last booth?"],code:`function solve(booths) {
    function price(a, b) {
        return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
    }
    const first = price(booths[0], booths[1]);
    const left = price(booths[0], booths[2]);
    const right = price(booths[1], booths[2]);
    return first + Math.min(left, right);
}`,pythonCode:`def solve(booths):
    def price(a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])
    first = price(booths[0], booths[1])
    left = price(booths[0], booths[2])
    right = price(booths[1], booths[2])
    return first + min(left, right)`,englishPseudocode:{javascript:`FUNCTION three festival booths
    FUNCTION price a cable between two booths
        Add their horizontal separation and vertical separation
    Find the required cable price for booths zero and one
    Price each possible connection from the last booth to the group
    Return the required price plus the cheaper final connection`,python:`FUNCTION three festival booths
    FUNCTION price a cable between two booths
        Add their horizontal separation and vertical separation
    Find the required cable price for booths zero and one
    Price each possible connection from the last booth to the group
    Return the required price plus the cheaper final connection`},walkthrough:`Booths are [0,0], [4,0], [1,1]. The required cable 0–1 costs 4.
Connecting the last booth to 0 costs 1 + 1 = 2. Connecting it to 1 costs 3 + 1 = 4.
Choose the cost-2 connection. Return 4 + 2 = 6.`,pythonWalkthrough:`Booths are [0,0], [4,0], [1,1]. The required cable 0–1 costs 4.
Connecting the last booth to 0 costs 1 + 1 = 2. Connecting it to 1 costs 3 + 1 = 4.
Choose the cost-2 connection. Return 4 + 2 = 6.`,explanation:"Both remaining choices span all three booths. Paying for both would add a positive-cost cycle, so the cheaper single connection completes the optimum.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`booths = [[0, 0], [4, 0], [1, 1]]
Output = 6`}],e=[{args:[[[0,0],[4,0],[1,1]]],want:6},{args:[[[0,0],[2,0],[1,1]]],want:4},{args:[[[4,0],[1,0],[1,-2]]],want:5}],n={descriptionMarkdown:t,solutions:o,cases:e};export{e as cases,n as default,t as descriptionMarkdown,o as solutions};
