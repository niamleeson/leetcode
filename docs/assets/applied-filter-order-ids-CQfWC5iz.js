const e=`Each row is [order ID, amount]. Return the IDs of orders that meet the minimum amount, in input order. This models filtering then selecting one database column.

**Examples**

\`\`\`text
orders = [[9, 4], [5, 8], [3, 7]]
minimum = 7
Output = [5, 3]
\`\`\`

\`\`\`text
orders = [[8, 1]]
minimum = 2
Output = []
\`\`\``,n=[{title:"Keep the IDs of qualifying orders",intuition:"Filtering chooses rows. Projection chooses which field survives.",approach:"Start with an empty list of IDs. For each order: If its amount reaches the minimum, keep its ID. Return the IDs in the order they were kept.",hints:["Compare the amount but keep the ID."],code:`function solve(orders, minimum) {
    const ids = [];
    for (const [id, amount] of orders) {
        if (amount >= minimum) ids.push(id);
    }
    return ids;
}`,pythonCode:`def solve(orders, minimum):
    ids = []
    for id, amount in orders:
        if amount >= minimum:
            ids.append(id)
    return ids`,englishPseudocode:{javascript:`FUNCTION Keep the IDs of qualifying orders with orders, minimum
    Start with an empty list of IDs.
    For each order:
        If its amount reaches the minimum, keep its ID.
    Return the IDs in the order they were kept.`,python:`FUNCTION Keep the IDs of qualifying orders with orders, minimum
    Start with an empty list of IDs.
    For each order:
        If its amount reaches the minimum, keep its ID.
    Return the IDs in the order they were kept.`},walkthrough:`1. Order 9 has amount 4, below 7. Keep nothing.
2. Order 5 has amount 8. Keep 5.
3. Order 3 has amount 7. Keep 3. Return [5, 3].`,pythonWalkthrough:`1. Order 9 has amount 4, below 7. Keep nothing.
2. Order 5 has amount 8. Keep 5.
3. Order 3 has amount 7. Keep 3. Return [5, 3].`,explanation:"In SQL the clauses are `SELECT id FROM orders WHERE amount >= minimum`. A SQL result needs an explicit ORDER BY when ordering matters.",timeComplexity:"O(N)",spaceComplexity:"O(K) including the output",variables:{N:"number of orders",K:"number of qualifying orders"},example:`orders = [[9, 4], [5, 8], [3, 7]]
minimum = 7
Output = [5, 3]`}],t=[{args:[[[9,4],[5,8],[3,7]],7],want:[5,3]},{args:[[[8,1]],2],want:[]},{args:[[],0],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
