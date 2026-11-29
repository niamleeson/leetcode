const e=`Prices are sorted from highest to lowest and may repeat. Given a positive one-based rank, return that distinct price, or null if there are too few distinct prices. This models DISTINCT followed by ordered selection.

**Examples**

\`\`\`text
prices = [9, 9, 7, 4]
rank = 2
Output = 7
\`\`\`

\`\`\`text
prices = [5, 5]
rank = 2
Output = null
\`\`\``,n=[{title:"Pick the requested distinct price",intuition:"Each run of equal prices occupies one distinct rank. The first price at the requested rank is sufficient.",approach:"Begin with no distinct prices seen. Visit prices from highest to lowest: When a new price begins, count it once. If that count reaches the requested rank, return its price. Return a missing value if the scan ends first.",hints:["Which rows are the first rows of their price groups?"],code:`function solve(prices, rank) {
    let seen = 0;
    for (let i = 0; i < prices.length; i++) {
        if (i === 0 || prices[i] !== prices[i - 1]) {
            seen++;
            if (seen === rank) return prices[i];
        }
    }
    return null;
}`,pythonCode:`def solve(prices, rank):
    seen = 0
    for i, price in enumerate(prices):
        if i == 0 or price != prices[i - 1]:
            seen += 1
            if seen == rank:
                return price
    return None`,englishPseudocode:{javascript:`FUNCTION Pick the requested distinct price with prices, rank
    Begin with no distinct prices seen.
    Visit prices from highest to lowest:
        When a new price begins, count it once.
        If that count reaches the requested rank, return its price.
    Return a missing value if the scan ends first.`,python:`FUNCTION Pick the requested distinct price with prices, rank
    Begin with no distinct prices seen.
    Visit prices from highest to lowest:
        When a new price begins, count it once.
        If that count reaches the requested rank, return its price.
    Return a missing value if the scan ends first.`},walkthrough:`1. The first 9 is distinct rank 1.
2. The next 9 belongs to the same group.
3. The first 7 begins rank 2, the requested rank. Return 7.`,pythonWalkthrough:`1. The first 9 is distinct rank 1.
2. The next 9 belongs to the same group.
3. The first 7 begins rank 2, the requested rank. Return 7.`,explanation:"The values are presorted, so encountering a different price suffices to detect the next rank.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of price rows"},example:`prices = [9, 9, 7, 4]
rank = 2
Output = 7`}],t=[{args:[[9,9,7,4],2],want:7},{args:[[5,5],2],want:null},{args:[[],1],want:null}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
