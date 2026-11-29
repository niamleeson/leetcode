const t=`For a single type, give at most one gift with each paid copy. With two gifts available, the totals for zero through three purchases are [0, 2, 4, 5].

**Examples**

\`\`\`text
gifts = 2
copies = 3
Output = [0, 2, 4, 5]
\`\`\`

\`\`\`text
gifts = 1
copies = 2
Output = [0, 2, 3]
\`\`\``,e=[{title:"Spread two gifts across purchases",intuition:"After k purchases the shopper has k paid items and at most one gift per purchase, capped by the available gifts.",approach:"For each number of copies, cap the gift count by both limits.",hints:["Can more gifts be claimed than either purchases made or gifts stocked?"],code:`function solve(gifts, copies) {
    const totals = [];
    for (let bought = 0; bought <= copies; bought++) {
        const claimed = Math.min(bought, gifts);
        totals.push(bought + claimed);
    }
    return totals;
}`,pythonCode:`def solve(gifts, copies):
    totals = []
    for bought in range(copies + 1):
        claimed = min(bought, gifts)
        totals.append(bought + claimed)
    return totals`,englishPseudocode:{javascript:`FUNCTION spread two gifts across purchases
    For each purchase count from zero through the limit:
        Take one gift per purchase until the available gifts run out
        Add paid items and claimed gifts to get the total
    Return the totals in purchase order`,python:`FUNCTION spread two gifts across purchases
    For each purchase count from zero through the limit:
        Take one gift per purchase until the available gifts run out
        Add paid items and claimed gifts to get the total
    Return the totals in purchase order`},walkthrough:`Two gifts are available.
Zero purchases give 0. One purchase earns one gift for total 2.
Two purchases earn both gifts for total 4. Three purchases still earn only two gifts, total 5.
Return [0, 2, 4, 5].`,pythonWalkthrough:`Two gifts are available.
Zero purchases give 0. One purchase earns one gift for total 2.
Two purchases earn both gifts for total 4. Three purchases still earn only two gifts, total 5.
Return [0, 2, 4, 5].`,explanation:"After all gifts are claimed, the total continues growing by only the paid copies.",timeComplexity:"O(C + 1)",spaceComplexity:"O(C + 1)",variables:{C:"Largest purchase count requested."},example:`gifts = 2
copies = 3
Output = [0, 2, 4, 5]`}],a=[{args:[2,3],want:[0,2,4,5]},{args:[1,2],want:[0,2,3]}],o={descriptionMarkdown:t,solutions:e,cases:a};export{a as cases,o as default,t as descriptionMarkdown,e as solutions};
