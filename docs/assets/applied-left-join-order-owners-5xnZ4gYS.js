const e=`Each order gives [order ID, owner ID]. A dictionary maps uppercase owner IDs to names. Return [order ID, name] for every order, using null when the owner is missing. Preserve input order. This models a left join against unique keys.

**Examples**

\`\`\`text
orders = [[6, "A"], [3, "Z"], [9, "A"]]
names = {"A": "Ana"}
Output = [[6, "Ana"], [3, null], [9, "Ana"]]
\`\`\`

\`\`\`text
orders = [[8, "B"]]
names = {}
Output = [[8, null]]
\`\`\``,n=[{title:"Keep orders with missing owners",intuition:"The left side determines which rows survive. Each output row gets the name belonging to its own key.",approach:"Start with no joined rows. For every order: Find the name for its owner, using a missing value if necessary. Keep the order ID together with that name. Return all joined rows.",hints:["What should the output contain when an owner is missing?"],code:`function solve(orders, names) {
    const rows = [];
    for (const [order, owner] of orders) {
        rows.push([order, names[owner] ?? null]);
    }
    return rows;
}`,pythonCode:`def solve(orders, names):
    rows = []
    for order, owner in orders:
        rows.append([order, names.get(owner)])
    return rows`,englishPseudocode:{javascript:`FUNCTION Keep orders with missing owners with orders, names
    Start with no joined rows.
    For every order:
        Find the name for its owner, using a missing value if necessary.
        Keep the order ID together with that name.
    Return all joined rows.`,python:`FUNCTION Keep orders with missing owners with orders, names
    Start with no joined rows.
    For every order:
        Find the name for its owner, using a missing value if necessary.
        Keep the order ID together with that name.
    Return all joined rows.`},walkthrough:`1. Order 6 matches A, so append [6, "Ana"].
2. Order 3 has no match for Z. Append [3, null].
3. Order 9 also matches A. Append [9, "Ana"] and return all three rows.`,pythonWalkthrough:`1. Order 6 matches A, so append [6, "Ana"].
2. Order 3 has no match for Z. Append [3, null].
3. Order 9 also matches A. Append [9, "Ana"] and return all three rows.`,explanation:"A SQL LEFT JOIN preserves unmatched rows on the left. A missing lookup changes the name field only.",timeComplexity:"O(N) expected",spaceComplexity:"O(N) including the output",variables:{N:"number of orders"},example:`orders = [[6, "A"], [3, "Z"], [9, "A"]]
names = {"A": "Ana"}
Output = [[6, "Ana"], [3, null], [9, "Ana"]]`}],r=[{args:[[[6,"A"],[3,"Z"],[9,"A"]],{A:"Ana"}],want:[[6,"Ana"],[3,null],[9,"Ana"]]},{args:[[[8,"B"]],{}],want:[[8,null]]},{args:[[],{}],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,o as default,e as descriptionMarkdown,n as solutions};
