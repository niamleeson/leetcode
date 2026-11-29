const t='Return a dictionary mapping each shop name to its sales total. Rows contain [shop, amount]. Shop names consist of uppercase letters. This models SQL GROUP BY.\n\n**Examples**\n\n```text\nsales = [["A", 2], ["B", 4], ["A", 5]]\nOutput = {"A": 7, "B": 4}\n```\n\n```text\nsales = [["C", 0]]\nOutput = {"C": 0}\n```',s=[{title:"Build one sales total per shop",intuition:"The same single-shop rule can run for every shop if each shop owns a separate total.",approach:"Start with no shop totals. For each sale: Find this shop’s total so far, starting at zero for a new shop. Add the sale to that total and save it under the same shop. Return the totals.",hints:["What should the prior total be the first time a shop appears?"],code:`function solve(sales) {
    const totals = {};
    for (const [shop, amount] of sales) {
        const prior = totals[shop] ?? 0;
        totals[shop] = prior + amount;
    }
    return totals;
}`,pythonCode:`def solve(sales):
    totals = {}
    for shop, amount in sales:
        prior = totals.get(shop, 0)
        totals[shop] = prior + amount
    return totals`,englishPseudocode:{javascript:`FUNCTION Build one sales total per shop with sales
    Start with no shop totals.
    For each sale:
        Find this shop’s total so far, starting at zero for a new shop.
        Add the sale to that total and save it under the same shop.
    Return the totals.`,python:`FUNCTION Build one sales total per shop with sales
    Start with no shop totals.
    For each sale:
        Find this shop’s total so far, starting at zero for a new shop.
        Add the sale to that total and save it under the same shop.
    Return the totals.`},walkthrough:`1. A is new. Save 0 + 2 = 2 for A.
2. B is new. Save 0 + 4 = 4 for B.
3. A already has 2. Add 5 and return {"A": 7, "B": 4}.`,pythonWalkthrough:`1. A is new. Save 0 + 2 = 2 for A.
2. B is new. Save 0 + 4 = 4 for B.
3. A already has 2. Add 5 and return {"A": 7, "B": 4}.`,explanation:"The SQL operation is `SELECT shop, SUM(amount) FROM sales GROUP BY shop`. Each sale updates exactly one group.",timeComplexity:"O(N) expected",spaceComplexity:"O(G)",variables:{N:"number of sales",G:"number of distinct shops"},example:`sales = [["A", 2], ["B", 4], ["A", 5]]
Output = {"A": 7, "B": 4}`}],a=[{args:[[["A",2],["B",4],["A",5]]],want:{A:7,B:4}},{args:[[["C",0]]],want:{C:0}},{args:[[]],want:{}}],o={descriptionMarkdown:t,solutions:s,cases:a};export{a as cases,o as default,t as descriptionMarkdown,s as solutions};
