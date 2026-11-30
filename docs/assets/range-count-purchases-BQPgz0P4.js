const e=`Each purchase costs a positive price. Given nonnegative tokens, repeatedly buy while the balance covers that price. Return how many purchases you made.

**Examples**

\`\`\`text
tokens = 8
price = 3
Output = 2
\`\`\`

\`\`\`text
tokens = 2
price = 3
Output = 0
\`\`\``,n=[{title:"Count each purchase as it happens",intuition:"The previous exercise changed the balance. This time also count how often the change happens.",hints:["Should checking the final insufficient balance increase the count?"],approach:"Keep the familiar affordability loop. Increment a separate counter only after a purchase.",code:`function solve(tokens, price) {
    let purchases = 0;
    while (tokens >= price) {
        tokens -= price;
        purchases += 1;
    }
    return purchases;
}`,pythonCode:`def solve(tokens, price):
    purchases = 0
    while tokens >= price:
        tokens -= price
        purchases += 1
    return purchases`,englishPseudocode:{javascript:`FUNCTION count affordable purchases
    Start with no purchases
    While enough tokens remain:
        Pay for one purchase
        Count the completed purchase
    Return the count`,python:`FUNCTION count affordable purchases
    Start with no purchases
    While enough tokens remain:
        Pay for one purchase
        Count the completed purchase
    Return the count`},walkthrough:"With 8 tokens at a price of 3, buy once: 5 tokens remain, count 1. Buy again: 2 remain, count 2. A third purchase is unaffordable. Return 2.",pythonWalkthrough:"With 8 tokens at a price of 3, buy once: 5 tokens remain, count 1. Buy again: 2 remain, count 2. A third purchase is unaffordable. Return 2.",explanation:"One counter update follows each actual purchase. A failed affordability test completes no purchase.",timeComplexity:"O(P + 1)",spaceComplexity:"O(1)",variables:{P:"number of completed purchases"},example:`tokens = 8
price = 3
Output = 2`}],t=[{args:[8,3],want:2},{args:[2,3],want:0},{args:[6,3],want:2}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
