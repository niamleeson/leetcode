const e=`Add B and consider only a 5-dollar budget. With only A, both the 5-dollar and the 2-dollar answers are 3. Use those answers to compare skipping B with buying it.

**Examples**

\`\`\`text
previous = [0, 0, 3, 3, 3, 3]
price = 3
value = 5
budget = 5
Output = 8
\`\`\`

\`\`\`text
previous = [0, 0, 3]
price = 3
value = 5
budget = 2
Output = 3
\`\`\``,t=[{title:"Fill one cell for a second offer",intuition:"Both candidates read the supplied previous row, which contains scores using only older offers. This guarantees the new offer is bought at most once.",approach:"Compare the previous score at the same budget with the new value plus the previous score after spending its price.",hints:["Which row must both alternatives read?"],code:`function solve(previous, price, value, budget) {
    const skip = previous[budget];
    if (price > budget) {
        return skip;
    }
    const take = value + previous[budget - price];
    return Math.max(skip, take);
}`,pythonCode:`def solve(previous, price, value, budget):
    skip = previous[budget]
    if price > budget:
        return skip
    take = value + previous[budget - price]
    return max(skip, take)`,englishPseudocode:{javascript:`FUNCTION fill one cell for a second offer
    Read the earlier score at the full budget for skipping
    If the new offer is unaffordable, return that score
    For buying, add the new value to the earlier score at the money left
    Return the better candidate`,python:`FUNCTION fill one cell for a second offer
    Read the earlier score at the full budget for skipping
    If the new offer is unaffordable, return that score
    For buying, add the new value to the earlier score at the money left
    Return the better candidate`},walkthrough:`At budget 5 the previous score is 3.
Buying B for 3 adds 5 and leaves 2. The previous score at 2 is 3.
Compare skipping for 3 with buying for 8. Return 8.`,pythonWalkthrough:`At budget 5 the previous score is 3.
Buying B for 3 adds 5 and leaves 2. The previous score at 2 is 3.
Compare skipping for 3 with buying for 8. Return 8.`,explanation:"The earlier row contains no copy of the newly considered offer.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`previous = [0, 0, 3, 3, 3, 3]
price = 3
value = 5
budget = 5
Output = 8`}],n=[{args:[[0,0,3,3,3,3],3,5,5],want:8},{args:[[0,0,3],3,5,2],want:3}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
