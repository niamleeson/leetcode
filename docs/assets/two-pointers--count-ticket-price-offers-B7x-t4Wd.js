const e=`Ticket prices are sorted in nondecreasing order. A promotion pairs two distinct tickets whose prices sum to target. Return how many different pairs of price values can be advertised. Two tickets with the same price may form one offer.

**Examples**

\`\`\`text
prices = [1, 1, 2, 2, 3, 3]
target = 4
Output = 2
\`\`\`

\`\`\`text
prices = [2]
target = 4
Output = 0
\`\`\`

\`\`\`text
prices = [3, 3, 3]
target = 6
Output = 1
\`\`\``,t=[{title:"Count ticket-price offers",intuition:"Sorted prices justify eliminating a low or high endpoint, while equal prices must be grouped to avoid advertising duplicate offers.",approach:"Shrink the search according to the sum, then deduplicate only after reporting a valid match.",hints:["A pair uses distinct tickets but need not use distinct prices."],code:`function solve(prices, target) {
    let left = 0;
    let right = prices.length - 1;
    let offers = 0;
    while (left < right) {
        let total = prices[left] + prices[right];
        if (total < target) {
            left += 1;
        } else {
            if (total > target) {
                right -= 1;
            } else {
                offers += 1;
                let low = prices[left];
                let high = prices[right];
                while (left < right && prices[left] === low) {
                    left += 1;
                }
                while (left < right && prices[right] === high) {
                    right -= 1;
                }
            }
        }
    }
    return offers;
}`,pythonCode:`def solve(prices, target):
    left = 0
    right = len(prices)-1
    offers = 0
    while left < right:
        total = prices[left]+prices[right]
        if total < target:
            left += 1
        elif total > target:
            right -= 1
        else:
            offers += 1
            low = prices[left]
            high = prices[right]
            while left < right and prices[left] == low:
                left += 1
            while left < right and prices[right] == high:
                right -= 1
    return offers`,englishPseudocode:{javascript:`FUNCTION count eligible price pairs
    Start at the cheapest and dearest remaining tickets
    If their sum is too low, move the cheaper end inward
    If too high, move the dearer end inward
    On a match, count one offer and skip copies of both matched prices
    Return the count when fewer than two positions remain`,python:`FUNCTION count eligible price pairs
    Start at the cheapest and dearest remaining tickets
    If their sum is too low, move the cheaper end inward
    If too high, move the dearer end inward
    On a match, count one offer and skip copies of both matched prices
    Return the count when fewer than two positions remain`},walkthrough:`1. For [1,1,2,2,3,3] and target 4, the outer values 1 and 3 form one offer.
2. Skip every 1 and 3. Two distinct tickets priced 2 remain and form one more offer.
3. Return 2.`,pythonWalkthrough:`1. For [1,1,2,2,3,3] and target 4, the outer values 1 and 3 form one offer.
2. Skip every 1 and 3. Two distinct tickets priced 2 remain and form one more offer.
3. Return 2.`,explanation:"Moving both equal-price runs past a hit preserves all offers with different values and counts no repeated offer.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of tickets."},example:`prices = [1, 1, 2, 2, 3, 3]
target = 4
Output = 2`}],n=[{args:[[1,1,2,2,3,3],4],want:2},{args:[[2],4],want:0},{args:[[3,3,3],6],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
