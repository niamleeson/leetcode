const e=`Give both shoppers 2 dollars. One can still choose A or B, while the other can only choose B. Their best totals are 3 and 0.

**Examples**

\`\`\`text
offers = [[2, 3], [3, 5]]
budget = 2
later_start = 1
Output = [3, 0]
\`\`\`

\`\`\`text
offers = [[2, 3], [3, 5]]
budget = 3
later_start = 1
Output = [5, 5]
\`\`\``,t=[{title:"Explain why the next offer matters",intuition:"Equal budgets can produce different results when the remaining offers differ. Return the scores starting with all offers and with only the suffix from later_start.",approach:"Solve the same budget twice from two different positions in the offer list.",hints:["Would a cache indexed only by money distinguish these shoppers?"],code:`function solve(offers, budget, laterStart) {
    function best(i, left) {
        if (i === offers.length) {
            return 0;
        }
        const skip = best(i + 1, left);
        const [price, value] = offers[i];
        if (price > left) {
            return skip;
        }
        const take = value + best(i + 1, left - price);
        return Math.max(skip, take);
    }
    return [best(0, budget), best(laterStart, budget)];
}`,pythonCode:`def solve(offers, budget, later_start):
    def best(i, left):
        if i == len(offers):
            return 0
        skip = best(i + 1, left)
        price, value = offers[i]
        if price > left:
            return skip
        take = value + best(i + 1, left - price)
        return max(skip, take)
    return [best(0, budget), best(later_start, budget)]`,englishPseudocode:{javascript:`FUNCTION explain why the next offer matters
    FUNCTION solve a given remaining offer list and budget
        Stop with zero past the last offer
        Explore skipping the next offer
        If it fits, also explore buying once and spending its price
        Return the largest legal total
    Solve from the first offer and from the supplied later position
    Return both answers in that order`,python:`FUNCTION explain why the next offer matters
    FUNCTION solve a given remaining offer list and budget
        Stop with zero past the last offer
        Explore skipping the next offer
        If it fits, also explore buying once and spending its price
        Return the largest legal total
    Solve from the first offer and from the supplied later position
    Return both answers in that order`},walkthrough:`With [[2,3],[3,5]] and 2 dollars, skipping A leaves only B, which costs 3 and cannot fit.
Taking A adds 3. B cannot fit the zero dollars left. The first shopper earns 3.
Starting directly at B leaves the second shopper with no affordable choice.
Return [3, 0].`,pythonWalkthrough:`With [[2,3],[3,5]] and 2 dollars, skipping A leaves only B, which costs 3 and cannot fit.
Taking A adds 3. B cannot fit the zero dollars left. The first shopper earns 3.
Starting directly at B leaves the second shopper with no affordable choice.
Return [3, 0].`,explanation:"A valid cached answer depends on the next offer as well as what the shopper can spend.",timeComplexity:"O(2^N)",spaceComplexity:"O(N + 1)",variables:{N:"Number of one-copy offers."},example:`offers = [[2, 3], [3, 5]]
budget = 2
later_start = 1
Output = [3, 0]`}],n=[{args:[[[2,3],[3,5]],2,1],want:[3,0]},{args:[[[2,3],[3,5]],3,1],want:[5,5]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
