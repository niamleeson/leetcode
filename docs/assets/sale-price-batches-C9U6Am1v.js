const e=`Write solve(prices, counts, budget). The first counts[i] purchases at prices[i] give two items each. Each further purchase gives one. Purchases are unlimited and prices are positive. Return the most items you can obtain. The input lists have the same positive length. Counts may be zero and the budget may be as large as a billion.

**Examples**

\`\`\`text
prices = [3, 5, 6]
counts = [0, 2, 6]
budget = 13
Output = 5
\`\`\`

\`\`\`text
prices = [4, 7]
counts = [0, 2]
budget = 8
Output = 2
\`\`\``,t={question:"If one ordinary copy costs 3, what is the most you should spend to gain two items? What if the pair costs exactly 6?",answer:"Two ordinary copies cost 6. A pair for 5 saves a dollar, while a pair for 6 ties. You can ignore ties and spend the remainder on ordinary copies."},a=[{title:"Price pairs against two singles",intuition:"Each rewarded purchase is a two-item package. For a fixed number of packages, the cheapest available packages leave the most money for ordinary copies.",approach:"Find the cheapest single price. Visit offers by increasing price. Take as many pairs as you can while a pair beats two singles. Finish with ordinary copies at the cheapest price.",hints:["Compare the price of two ordinary copies with one rewarded purchase.","Buying one pair can displace at most two ordinary copies if it costs less than twice the cheapest price."],code:`function solve(prices, counts, budget) {
    const base = prices.reduce((best, price) => Math.min(best, price));
    const offers = prices.map((price, i) => [price, counts[i]]);
    offers.sort((a, b) => a[0] - b[0]);
    let items = 0;
    for (const [price, limit] of offers) {
        if (price >= 2 * base || price > budget) break;
        const take = Math.min(limit, Math.floor(budget / price));
        items += 2 * take;
        budget -= take * price;
    }
    return items + Math.floor(budget / base);
}`,pythonCode:`def solve(prices, counts, budget):
    base = min(prices)
    items = 0
    for price, limit in sorted(zip(prices, counts)):
        if price >= 2 * base or price > budget:
            break
        take = min(limit, budget // price)
        items += 2 * take
        budget -= take * price
    return items + budget // base`,englishPseudocode:{javascript:`FUNCTION maximize items from priced pairs
    Find the cheapest single price
    Sort offers by price
    For each affordable offer cheaper than two singles
        Take the smaller of its reward count and the affordable quantity
        Pay for the batch and count two items per purchase
    Spend the remaining budget on the cheapest singles`,python:`FUNCTION maximize items from priced pairs
    Find the cheapest single price
    Sort offers by price
    For each affordable offer cheaper than two singles
        Take the smaller of its reward count and the affordable quantity
        Pay for the batch and count two items per purchase
    Spend the remaining budget on the cheapest singles`},walkthrough:`1. At price 3 there are zero pairs. Two singles cost 6.
2. With 13 available, buy two pairs for 5 each. Count four items and keep 3.
3. A pair for 6 would tie two singles. Spend 3 for one ordinary copy and return 5.`,pythonWalkthrough:`1. At price 3 there are zero pairs. Two singles cost 6.
2. With 13 available, buy two pairs for 5 each. Count four items and keep 3.
3. A pair for 6 would tie two singles. Spend 3 for one ordinary copy and return 5.`,explanation:"For any fixed number of pairs, replacing a costlier pair with a cheaper available one preserves the count and saves money. Adding another affordable pair priced below two singles sacrifices at most two singles and gains two items. This proves that taking each useful batch is safe. Once the cheapest type has exhausted its rewards, its remaining copies cost the base price. If its rewards still remain, there is too little money to buy even one more copy.",timeComplexity:"O(n log n)",spaceComplexity:"O(n)",variables:{n:"number of types"},example:`prices = [3, 5, 6]
counts = [0, 2, 6]
budget = 13
Output = 5`}],i=[{args:[[3,5,6],[0,2,6],13],want:5},{args:[[4,7],[0,2],8],want:2},{args:[[3,4],[2,3],12],want:6},{args:[[2,4],[0,6],7],want:3},{args:[[6],[0],3],want:0},{args:[[3,1],[1,1],1e9],want:1000000001}],s={descriptionMarkdown:e,designCheck:t,solutions:a,cases:i};export{i as cases,s as default,e as descriptionMarkdown,t as designCheck,a as solutions};
