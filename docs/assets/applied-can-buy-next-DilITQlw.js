const e=`The ticket prices have already been sorted. Given your remaining money and the next ticket price, return the money left after buying it. Return −1 if you cannot afford the ticket. Money is nonnegative and the price is positive.

**Examples**

\`\`\`text
money = 4
price = 1
Output = 3
\`\`\`

\`\`\`text
money = 3
price = 3
Output = 0
\`\`\``,n=[{title:"Buy one more ticket if it fits",intuition:"Once prices are sorted, a single affordability check determines the next decision.",approach:"If the next price is too high, report that shopping ends. Otherwise pay this price and return the remaining money.",hints:["An exact fit leaves zero money."],code:`function solve(money, price) {
    if (price > money) return -1;
    return money - price;
}`,pythonCode:`def solve(money, price):
    if price > money:
        return -1
    return money - price`,englishPseudocode:{javascript:`FUNCTION Buy one more ticket if it fits with money, price
    If the next price is too high, report that shopping ends.
    Otherwise pay this price and return the remaining money.`,python:`FUNCTION Buy one more ticket if it fits with money, price
    If the next price is too high, report that shopping ends.
    Otherwise pay this price and return the remaining money.`},walkthrough:`1. Current money is 4. The next price is 1, which fits.
2. Pay 1 and return 3.`,pythonWalkthrough:`1. Current money is 4. The next price is 1, which fits.
2. Pay 1 and return 3.`,explanation:"Checking this one ticket is the decision a cheapest-first scan repeats.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`money = 4
price = 1
Output = 3`}],t=[{args:[4,1],want:3},{args:[3,3],want:0},{args:[1,3],want:-1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
