const t=`Each sale is [shop, amount]. Return the total for the named shop, using zero if it has no sales. This is a JavaScript/Python model of a grouped sum.

**Examples**

\`\`\`text
sales = [["A", 2], ["B", 4], ["A", 5]]
shop = "A"
Output = 7
\`\`\`

\`\`\`text
sales = [["B", 4]]
shop = "A"
Output = 0
\`\`\``,o=[{title:"Total the sales at one shop",intuition:"One group needs one running total.",approach:"Start the shop total at zero. For each sale: If it belongs to this shop, add its amount to the total. Return the total.",hints:["Ignore a sale when its shop differs from the requested one."],code:`function solve(sales, shop) {
    let total = 0;
    for (const [name, amount] of sales) {
        if (name === shop) total += amount;
    }
    return total;
}`,pythonCode:`def solve(sales, shop):
    total = 0
    for name, amount in sales:
        if name == shop:
            total += amount
    return total`,englishPseudocode:{javascript:`FUNCTION Total the sales at one shop with sales, shop
    Start the shop total at zero.
    For each sale:
        If it belongs to this shop, add its amount to the total.
    Return the total.`,python:`FUNCTION Total the sales at one shop with sales, shop
    Start the shop total at zero.
    For each sale:
        If it belongs to this shop, add its amount to the total.
    Return the total.`},walkthrough:`1. Shop A receives 2. Its total becomes 2.
2. The sale of 4 belongs to B, so the total stays 2.
3. Add the next A sale of 5. Return 7.`,pythonWalkthrough:`1. Shop A receives 2. Its total becomes 2.
2. The sale of 4 belongs to B, so the total stays 2.
3. Add the next A sale of 5. Return 7.`,explanation:"Matching the key assigns each contribution to its group. The empty group contributes zero by the rule of this exercise.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of sales"},example:`sales = [["A", 2], ["B", 4], ["A", 5]]
shop = "A"
Output = 7`}],e=[{args:[[["A",2],["B",4],["A",5]],"A"],want:7},{args:[[["B",4]],"A"],want:0},{args:[[],"C"],want:0}],s={descriptionMarkdown:t,solutions:o,cases:e};export{e as cases,s as default,t as descriptionMarkdown,o as solutions};
