const e=`Write solve(items, budget) for Sale II. Each row is [factor, price]. Buying a copy allows up to one free copy of a different type whose factor is a multiple of the purchased factor. Each ordered buyer–gift pair works once. Free copies earn no rewards. Paid copies are unlimited. Maximize the number of items. There are 1 to 100,000 types with factors from 1 to the number of types. Prices and budget range from 1 to a billion.

**Examples**

\`\`\`text
items = [[1, 2], [2, 3], [3, 3]]
budget = 6
Output = 5
\`\`\`

\`\`\`text
items = [[2, 4], [1, 7]]
budget = 8
Output = 2
\`\`\``,t={question:"Which input bound lets you count rewards in an array? Which bound makes one DP cell per dollar impractical?",answer:"All factors fit in an array of size n + 1. The budget can reach a billion, so keep it as a single remaining amount. Visit each type once after sorting."},n=[{title:"Handle a billion-dollar budget",intuition:"A pair of item types earns one gift at most. Count those opportunities using multiples, then treat each opportunity as a purchase worth two items at the buyer’s price.",approach:"Separate factors and prices. Count the eligible gifts for each type. Pass the prices and counts to the batch algorithm. It processes a whole group of affordable pairs in one calculation.",hints:["Factors determine quantities. Prices decide which pairs to buy first.","The amount of memory should grow with the number of types."],code:`function rewardCounts(factors) {
    const n = factors.length;
    const frequency = Array(n + 1).fill(0);
    for (const factor of factors) frequency[factor]++;

    const totals = Array(n + 1).fill(0);
    for (let divisor = 1; divisor <= n; divisor++) {
        for (let multiple = divisor; multiple <= n; multiple += divisor) {
            totals[divisor] += frequency[multiple];
        }
    }
    return factors.map(factor => totals[factor] - 1);
}

function buyBatches(prices, counts, budget) {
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
}

function solve(items, budget) {
    const factors = items.map(item => item[0]);
    const prices = items.map(item => item[1]);
    return buyBatches(prices, rewardCounts(factors), budget);
}`,pythonCode:`def reward_counts(factors):
    n = len(factors)
    frequency = [0] * (n + 1)
    for factor in factors:
        frequency[factor] += 1

    totals = [0] * (n + 1)
    for divisor in range(1, n + 1):
        for multiple in range(divisor, n + 1, divisor):
            totals[divisor] += frequency[multiple]
    return [totals[factor] - 1 for factor in factors]

def buy_batches(prices, counts, budget):
    base = min(prices)
    items = 0
    for price, limit in sorted(zip(prices, counts)):
        if price >= 2 * base or price > budget:
            break
        take = min(limit, budget // price)
        items += 2 * take
        budget -= take * price
    return items + budget // base

def solve(items, budget):
    factors = [factor for factor, price in items]
    prices = [price for factor, price in items]
    return buy_batches(prices, reward_counts(factors), budget)`,englishPseudocode:{javascript:`FUNCTION maximize copies in Sale II
    Count the frequency of each factor
    Sum frequencies over multiples for each possible factor
    Pair each price with its factor total minus one
    Sort these offers by increasing price
    Buy the affordable rewarded copies cheaper than two ordinary copies
    Return twice the number of rewarded copies plus the remaining affordable singles`,python:`FUNCTION maximize copies in Sale II
    Count the frequency of each factor
    Sum frequencies over multiples for each possible factor
    Pair each price with its factor total minus one
    Sort these offers by increasing price
    Buy the affordable rewarded copies cheaper than two ordinary copies
    Return twice the number of rewarded copies plus the remaining affordable singles`},walkthrough:`1. The factors [1, 2, 3] give counts [2, 0, 0]. One purchase at price 2 earns just one of the two gifts.
2. The two price-2 rewards fit in the budget of 6. Spend 4 and count four items.
3. Two dollars remain, enough for an ordinary copy of the cheapest type. Return 5.`,pythonWalkthrough:`1. The factors [1, 2, 3] give counts [2, 0, 0]. One purchase at price 2 earns just one of the two gifts.
2. The two price-2 rewards fit in the budget of 6. Spend 4 and count four items.
3. Two dollars remain, enough for an ordinary copy of the cheapest type. Return 5.`,explanation:"Every type with r eligible partners can use its first r paid purchases for distinct gifts. After that, another paid copy has value one. The dividend from buying a pair is independent of rewards at every other type because the limit belongs to an ordered pair. A multiples scan plus sorting depends on the number of types and avoids iterating over the budget or each potential gift.",timeComplexity:"O(n log n)",spaceComplexity:"O(n)",variables:{n:"number of types"},example:`items = [[1, 2], [2, 3], [3, 3]]
budget = 6
Output = 5`}],r=[{args:[[[1,2],[2,3],[3,3]],6],want:5},{args:[[[2,4],[1,7]],8],want:2},{args:[[[1,3],[1,3],[1,3]],18],want:12},{args:[[[1,4]],2],want:0},{args:[[[1,1],[1,1]],1e9],want:1000000002},{args:[[[2,3],[1,5],[3,6]],13],want:5},{args:[[[2,1],[2,1],[2,1]],2],want:4}],o={descriptionMarkdown:e,designCheck:t,solutions:n,cases:r};export{r as cases,o as default,e as descriptionMarkdown,t as designCheck,n as solutions};
