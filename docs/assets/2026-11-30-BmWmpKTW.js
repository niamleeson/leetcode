const o=1357,t="2026-11-30",e={kind:"same-approach",summary:"Both cashiers look up unit prices in a map and discount the same orders. They store the order count differently.",details:["Your JavaScript keeps the total customer count and checks its remainder after adding the line items. The catalog TypeScript cashier advances its counter modulo n before adding the line items. Its counter returns to zero on every discounted order.","Your lookup uses the catalog price directly. The catalog TypeScript code supplies zero as a fallback. The problem guarantees every purchased ID exists and every price is positive, so both give the same bills."]},n=[{title:"Look up prices and count orders",code:`var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.customerCount = 0;
    this.priceMap = new Map();

    // Store the price of each product.
    for (let i = 0; i < products.length; i++) {
        this.priceMap.set(products[i], prices[i]);
    }
};

Cashier.prototype.getBill = function(product, amount) {
    let total = 0;

    // Calculate the total cost of the order.
    for (let i = 0; i < product.length; i++) {
        const price = this.priceMap.get(product[i]);
        total += price * amount[i];
    }

    // Count the current customer.
    this.customerCount++;

    // Apply the discount to every nth customer.
    if (this.customerCount % this.n === 0) {
        total -= total * this.discount / 100;
    }

    return total;
};`,intuition:"Two customers can buy the same basket and owe different amounts. The subtotal depends on this basket, while the discount depends on how many customers this particular cashier has served.",approach:"When creating the cashier, pair each product ID with its price and start its customer count at zero. For each new bill, multiply every unit price by its quantity and add the line totals. Count this order once. Whenever the new count is a multiple of n, reduce the whole bill by the discount percentage.",hints:["How can the cashier find a unit price even when the products in the basket arrive in a different order?","Which value must start over for each bill, and which value must survive until the next customer?","With n = 3, customers 3 and 6 both qualify. What do their order numbers have in common?"],englishPseudocode:{javascript:`FUNCTION set up the cashier
    Remember how often to discount and what percentage to take off
    Start the customer count at zero
    Create a table of prices
    For each product in the catalog
        Record its product ID with the price at the same position

FUNCTION calculate the current customer’s bill
    Start a fresh subtotal of zero
    For each product on the order
        Look up its unit price
        Add the cost of the requested quantity to the subtotal

    Count this customer once
    If this customer completes another group of the discount frequency
        Subtract the discount percentage of the subtotal

    Return the final bill`,python:`FUNCTION set up the cashier
    Remember how often to discount and what percentage to take off
    Start the customer count at zero
    Create a table of prices
    For each product in the catalog
        Record its product ID with the price at the same position

FUNCTION calculate the current customer’s bill
    Start a fresh subtotal of zero
    For each product on the order
        Look up its unit price
        Add the cost of the requested quantity to the subtotal

    Count this customer once
    If this customer completes another group of the discount frequency
        Subtract the discount percentage of the subtotal

    Return the final bill`},explanation:"Store the price map and customer count on the cashier instance. Each call starts its own total. Within the call, product[i] selects the unit price and amount[i] gives the quantity of that same item. Count a customer after all their products have been added, then apply the percentage to the completed subtotal.",timeComplexity:"O(P) expected setup, O(K) expected per bill",timeComplexityBreakdown:{variables:"P is the number of products in the catalog. K is the number of product IDs on this order.",title:"Create the cashier",phases:[{label:"Initialize the settings, customer counter and empty price map",cost:"O(1)"},{label:"Record the price of each of P products",cost:"O(P) expected"}],simplifications:["O(1) + O(P) = O(P) expected"],note:"The cashier builds the price map once. Each map insertion takes constant expected time.",operations:[{title:"Calculate one bill",phases:[{label:"Look up one price and add one line total for each of K ordered products",cost:"O(K) expected"},{label:"Increment the customer count, check discount eligibility and return the bill",cost:"O(1)"}],simplifications:["O(K) + O(1) = O(K) expected"],note:"Quantities are multiplied directly. Buying ten units of one product still requires just one lookup."}]},spaceComplexity:"O(P) stored on the cashier, O(1) additional space per bill",variables:{P:"number of products in the catalog",K:"number of product IDs in one order"},example:`n = 3, discount = 50%
Product IDs = [1, 2, 3, 4, 5, 6, 7]
Unit prices = [100, 200, 300, 400, 300, 200, 100]
The seven bills return [500, 4000, 800, 4000, 4000, 7350, 2500].`,walkthrough:`Set up the cashier with a 50% discount every third customer. Store the catalog prices by ID: 1 → 100, 2 → 200, 3 → 300, 4 → 400, 5 → 300, 6 → 200, 7 → 100. Start customerCount at 0. Each bill starts with total = 0.

1. Customer 1 buys one unit of ID 1 and two of ID 2. Add 1 × 100 and 2 × 200 to reach 500. Increment the count to 1. Its remainder after division by 3 is 1. Return 500.

2. Customer 2 buys ten each of IDs 3 and 7. Add 10 × 300 and 10 × 100 to reach 4000. Count 2 has remainder 2. Return 4000.

3. Customer 3 buys one of each product. Add 100 + 200 + 300 + 400 + 300 + 200 + 100 to reach 1600. Count 3 has remainder 0. Subtract 50% of 1600, which is 800. Return 800.

4. Customer 4 buys ten of ID 4. The subtotal is 10 × 400 = 4000. Count 4 has remainder 1. Return 4000.

5. Customer 5 buys ten each of IDs 7 and 3. Add 10 × 100 and 10 × 300 to reach 4000. Count 5 has remainder 2. Return 4000.

6. Customer 6 orders IDs [7, 5, 3, 1, 6, 4, 2] in quantities [10, 10, 10, 9, 9, 9, 7]. Their line totals in order are 1000, 3000, 3000, 900, 1800, 3600 and 1400. The subtotal is 14700. Count 6 has remainder 0. Subtract 7350 and return 7350.

7. Customer 7 buys five of ID 2, three of ID 3 and two of ID 5. Add 1000 + 900 + 600 to reach 2500. Count 7 has remainder 1. Return 2500.`,pythonCode:`class Cashier:
    def __init__(self, n: int, discount: int, products: list[int], prices: list[int]):
        self.n = n
        self.discount = discount
        self.customer_count = 0
        self.price_map = {}

        # Store the price of each product.
        for i in range(len(products)):
            self.price_map[products[i]] = prices[i]

    def getBill(self, product: list[int], amount: list[int]) -> float:
        total = 0

        # Calculate the total cost of the order.
        for i in range(len(product)):
            price = self.price_map[product[i]]
            total += price * amount[i]

        # Count the current customer.
        self.customer_count += 1

        # Apply the discount to every nth customer.
        if self.customer_count % self.n == 0:
            total -= total * self.discount / 100

        return total`,pythonWalkthrough:`Set up the cashier with a 50% discount every third customer. Store the catalog prices by ID: 1 → 100, 2 → 200, 3 → 300, 4 → 400, 5 → 300, 6 → 200, 7 → 100. Start customer_count at 0. Each bill starts with total = 0.

1. Customer 1 buys one unit of ID 1 and two of ID 2. Add 1 × 100 and 2 × 200 to reach 500. Increment the count to 1. Its remainder after division by 3 is 1. Return 500.

2. Customer 2 buys ten each of IDs 3 and 7. Add 10 × 300 and 10 × 100 to reach 4000. Count 2 has remainder 2. Return 4000.

3. Customer 3 buys one of each product. Add 100 + 200 + 300 + 400 + 300 + 200 + 100 to reach 1600. Count 3 has remainder 0. Subtract 50% of 1600, which is 800. Return 800.

4. Customer 4 buys ten of ID 4. The subtotal is 10 × 400 = 4000. Count 4 has remainder 1. Return 4000.

5. Customer 5 buys ten each of IDs 7 and 3. Add 10 × 100 and 10 × 300 to reach 4000. Count 5 has remainder 2. Return 4000.

6. Customer 6 orders IDs [7, 5, 3, 1, 6, 4, 2] in quantities [10, 10, 10, 9, 9, 9, 7]. Their line totals in order are 1000, 3000, 3000, 900, 1800, 3600 and 1400. The subtotal is 14700. Count 6 has remainder 0. Subtract 7350 and return 7350.

7. Customer 7 buys five of ID 2, three of ID 3 and two of ID 5. Add 1000 + 900 + 600 to reach 2500. Count 7 has remainder 1. Return 2500.`}],r={id:1357,date:t,comparison:e,solutions:n};export{e as comparison,t as date,r as default,o as id,n as solutions};
