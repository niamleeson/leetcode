const e='Rows contain [order ID, amount]. Return [order ID, size label] in the original order. Amounts of at least 10 are large; all others are small. This models a rowwise database projection.\n\n**Examples**\n\n```text\norders = [[3, 2], [8, 10]]\nOutput = [[3, "small"], [8, "large"]]\n```\n\n```text\norders = []\nOutput = []\n```',r=[{title:"Attach a computed column to every order",intuition:"Compute the label separately for each order while carrying along the ID identifying that row.",approach:"Start with no result rows. For each order: Choose the large label when it reaches ten, or the small label otherwise. Keep the order ID together with its label. Return the result rows.",hints:["Every input row produces exactly one output row."],code:`function solve(orders) {
    const result = [];
    for (const [id, amount] of orders) {
        let label = "small";
        if (amount >= 10) label = "large";
        result.push([id, label]);
    }
    return result;
}`,pythonCode:`def solve(orders):
    result = []
    for id, amount in orders:
        label = "small"
        if amount >= 10:
            label = "large"
        result.append([id, label])
    return result`,englishPseudocode:{javascript:`FUNCTION Attach a computed column to every order with orders
    Start with no result rows.
    For each order:
        Choose the large label when it reaches ten, or the small label otherwise.
        Keep the order ID together with its label.
    Return the result rows.`,python:`FUNCTION Attach a computed column to every order with orders
    Start with no result rows.
    For each order:
        Choose the large label when it reaches ten, or the small label otherwise.
        Keep the order ID together with its label.
    Return the result rows.`},walkthrough:`1. Order 3 has amount 2, so keep [3, "small"].
2. Order 8 has amount 10, so keep [8, "large"].
3. Return the two rows in input order.`,pythonWalkthrough:`1. Order 3 has amount 2, so keep [3, "small"].
2. Order 8 has amount 10, so keep [8, "large"].
3. Return the two rows in input order.`,explanation:"Projecting a calculated field preserves the number of rows. The SQL expression here is `CASE WHEN amount >= 10 THEN 'large' ELSE 'small' END`.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"number of orders"},example:`orders = [[3, 2], [8, 10]]
Output = [[3, "small"], [8, "large"]]`}],t=[{args:[[[3,2],[8,10]]],want:[[3,"small"],[8,"large"]]},{args:[[]],want:[]},{args:[[[2,15]]],want:[[2,"large"]]}],o={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,o as default,e as descriptionMarkdown,r as solutions};
