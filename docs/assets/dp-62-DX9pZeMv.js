const e=`Add a second reusable type. In your earlier DFS, decide where to continue after buying the first type and after skipping it.

**Examples**

\`\`\`text
offers = [[2, 3], [3, 4]]
budget = 4
Output = 6
\`\`\`

\`\`\`text
offers = [[2, 3], [3, 5]]
budget = 3
Output = 5
\`\`\`

\`\`\`text
offers = []
budget = 3
Output = 0
\`\`\``,t=[{title:"Stay on the offer after buying",intuition:"A skip closes one type, while a purchase with a positive price reduces the money and leaves the type available for another copy. Each offer is [price, value].",approach:"Stay at this type after buying and move past it after skipping.",hints:["Which offers are available immediately after purchasing one reusable copy?"],code:`function solve(offers, budget) {
    function best(i, left) {
        if (i === offers.length) {
            return 0;
        }
        const skip = best(i + 1, left);
        const [price, value] = offers[i];
        if (price > left) {
            return skip;
        }
        const take = value + best(i, left - price);
        return Math.max(skip, take);
    }
    return best(0, budget);
}`,pythonCode:`def solve(offers, budget):
    def best(i, left):
        if i == len(offers):
            return 0
        skip = best(i + 1, left)
        price, value = offers[i]
        if price > left:
            return skip
        take = value + best(i, left - price)
        return max(skip, take)
    return best(0, budget)`,englishPseudocode:{javascript:`FUNCTION stay on the offer after buying
    FUNCTION choose among the remaining types
        Return zero after the last type
        For skipping, advance to the next type with the same money
        If this copy is too expensive, return the skip choice
        For buying, earn its value and stay on this type with less money
        Return the higher total
    Start at the first reusable type`,python:`FUNCTION stay on the offer after buying
    FUNCTION choose among the remaining types
        Return zero after the last type
        For skipping, advance to the next type with the same money
        If this copy is too expensive, return the skip choice
        For buying, earn its value and stay on this type with less money
        Return the higher total
    Start at the first reusable type`},walkthrough:`Use A = [2, 3], B = [3, 4], and budget 4.
Skipping A allows one B for 4 points, with 1 dollar left. Skipping B as well earns 0.
Buying A earns 3 and leaves 2. B cannot fit, but another A can. Buy it and finish with 6.
Compare 4 with 6 and return 6.`,pythonWalkthrough:`Use A = [2, 3], B = [3, 4], and budget 4.
Skipping A allows one B for 4 points, with 1 dollar left. Skipping B as well earns 0.
Buying A earns 3 and leaves 2. B cannot fit, but another A can. Buy it and finish with 6.
Compare 4 with 6 and return 6.`,explanation:"Every purchase consumes positive money, so continuing to consider the same type still terminates.",timeComplexity:"O(2^(N + B))",spaceComplexity:"O(N + B + 1)",variables:{N:"Number of positive-price offer types.",B:"Whole-dollar budget. A path can advance at most N types and buy at most B copies."},example:`offers = [[2, 3], [3, 4]]
budget = 4
Output = 6`}],n=[{args:[[[2,3],[3,4]],4],want:6},{args:[[[2,3],[3,5]],3],want:5},{args:[[],3],want:0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
