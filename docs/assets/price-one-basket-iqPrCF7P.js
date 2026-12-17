const t=`Write solve(products, prices, order, amounts). The distinct product IDs in products are paired by position with unit prices. Each order ID appears in the catalog. Its amount is at the same index in amounts. Return the subtotal before any discount.

**Examples**

\`\`\`text
products = [42, 7]
prices = [3, 10]
order = [7, 42]
amounts = [2, 3]
Output = 29
\`\`\`

\`\`\`text
products = [9, 5]
prices = [8, 2]
order = [5]
amounts = [4]
Output = 8
\`\`\``,e={question:"Order ID 7 is first in the basket but second in the price list. Which position tells you the price and which tells you the quantity?",answer:"The ID identifies the catalog price of 10. The position in the basket identifies the quantity of 2. The line costs 20."},n=[{title:"Look up unit prices and total one basket",intuition:"Product IDs provide the common key between two lists that can appear in different orders.",approach:"Build a dictionary pairing each product ID with its price. For each order line, multiply the looked-up price by the amount and add the line to a running subtotal.",hints:["The product ID can exceed the catalog length.","Think about which calculation you can reuse for the next basket."],code:`function solve(products, prices, order, amounts) {
    const priceById = new Map();
    for (let i = 0; i < products.length; i++) {
        priceById.set(products[i], prices[i]);
    }
    let total = 0;
    for (let i = 0; i < order.length; i++) {
        total += priceById.get(order[i]) * amounts[i];
    }
    return total;
}`,pythonCode:`def solve(products, prices, order, amounts):
    price_by_id = dict(zip(products, prices))
    total = 0
    for product, amount in zip(order, amounts):
        total += price_by_id[product] * amount
    return total`,englishPseudocode:{javascript:`FUNCTION calculate one subtotal
    Pair product IDs with their unit prices in a dictionary
    Set the total to zero
    For each ID and quantity in the order
        Add its unit price times its quantity
    Return the total`,python:`FUNCTION calculate one subtotal
    Pair product IDs with their unit prices in a dictionary
    Set the total to zero
    For each ID and quantity in the order
        Add its unit price times its quantity
    Return the total`},walkthrough:`1. Save the prices 42 → 3 and 7 → 10.
2. Two units of 7 cost 20. Three units of 42 cost 9.
3. Return 20 + 9 = 29.`,pythonWalkthrough:`1. Save the prices 42 → 3 and 7 → 10.
2. Two units of 7 cost 20. Three units of 42 cost 9.
3. Return 20 + 9 = 29.`,explanation:"A cashier can build the dictionary once on construction and start a fresh subtotal for every bill. The lookup makes a bill depend on the number of order lines even when the catalog is large.",timeComplexity:"O(n + m) expected",spaceComplexity:"O(n)",variables:{n:"catalog size",m:"number of order lines"},example:`products = [42, 7]
prices = [3, 10]
order = [7, 42]
amounts = [2, 3]
Output = 29`}],o=[{args:[[42,7],[3,10],[7,42],[2,3]],want:29},{args:[[9,5],[8,2],[5],[4]],want:8},{args:[[6],[4],[6],[1]],want:4},{args:[[1,20,40],[2,3,7],[40,1],[4,5]],want:38},{args:[[8],[2],[],[]],want:0}],i={descriptionMarkdown:t,designCheck:e,solutions:n,cases:o};export{o as cases,i as default,t as descriptionMarkdown,e as designCheck,n as solutions};
