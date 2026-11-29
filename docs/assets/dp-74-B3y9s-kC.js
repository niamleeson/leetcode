const e=`One type grants two gifts with its first paid copy. List total items for zero through three purchases as [0, 3, 4, 5].

**Examples**

\`\`\`text
gifts = 2
copies = 3
Output = [0, 3, 4, 5]
\`\`\`

\`\`\`text
gifts = 0
copies = 2
Output = [0, 1, 2]
\`\`\`

\`\`\`text
gifts = 2
copies = 0
Output = [0]
\`\`\``,t=[{title:"Calculate a first-purchase bonus",intuition:"Buying nothing earns no gift. Every positive number of purchases earns one item per paid copy plus the same one-time bundle.",approach:"Create one row of totals using zero gifts for zero purchases and the full bundle for every positive purchase count.",hints:["How often is the gift bundle credited after the first purchase?"],code:`function solve(gifts, copies) {
    const totals = [0];
    for (let bought = 1; bought <= copies; bought++) {
        totals.push(bought + gifts);
    }
    return totals;
}`,pythonCode:`def solve(gifts, copies):
    totals = [0]
    for bought in range(1, copies + 1):
        totals.append(bought + gifts)
    return totals`,englishPseudocode:{javascript:`FUNCTION calculate a first-purchase bonus
    Record zero items for zero purchases
    For each positive purchase count:
        Record those paid items plus the one-time gift bundle
    Return all recorded totals`,python:`FUNCTION calculate a first-purchase bonus
    Record zero items for zero purchases
    For each positive purchase count:
        Record those paid items plus the one-time gift bundle
    Return all recorded totals`},walkthrough:`With two gifts, buying zero yields 0.
One purchase gives 1 paid item and 2 gifts, total 3.
Two purchases give 2 + 2 = 4. Three give 3 + 2 = 5.
Return [0, 3, 4, 5].`,pythonWalkthrough:`With two gifts, buying zero yields 0.
One purchase gives 1 paid item and 2 gifts, total 3.
Two purchases give 2 + 2 = 4. Three give 3 + 2 = 5.
Return [0, 3, 4, 5].`,explanation:"An additional purchase after the first increases the total by exactly one.",timeComplexity:"O(C + 1)",spaceComplexity:"O(C + 1)",variables:{C:"Largest number of purchases requested."},example:`gifts = 2
copies = 3
Output = [0, 3, 4, 5]`}],s=[{args:[2,3],want:[0,3,4,5]},{args:[0,2],want:[0,1,2]},{args:[2,0],want:[0]}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
