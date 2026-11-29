const e=`For that same type, return the gain of the next copy after zero, one, or two previous purchases.

**Examples**

\`\`\`text
gifts = 2
bought = 1
Output = 2
\`\`\`

\`\`\`text
gifts = 2
bought = 2
Output = 1
\`\`\`

\`\`\`text
gifts = 2
bought = 0
Output = 2
\`\`\``,t=[{title:"Find the next gain from the purchase count",intuition:"Each earlier paid copy used one available gift, up to the stock limit. The next gain includes a gift exactly while the number of previous purchases is below that limit.",approach:"Compare the previous paid copies with the available gift count.",hints:["Does the next purchase come before the gift limit has been reached?"],code:`function solve(gifts, bought) {
    if (bought < gifts) {
        return 2;
    }
    return 1;
}`,pythonCode:`def solve(gifts, bought):
    if bought < gifts:
        return 2
    return 1`,englishPseudocode:{javascript:`FUNCTION find the next gain from the purchase count
    Compare earlier purchases with the gift supply
    If a gift remains, return one paid item plus one gift
    Otherwise return one paid item`,python:`FUNCTION find the next gain from the purchase count
    Compare earlier purchases with the gift supply
    If a gift remains, return one paid item plus one gift
    Otherwise return one paid item`},walkthrough:`There are 2 gifts and 1 earlier purchase.
That purchase used one gift. One gift remains.
The next purchase earns a paid item and a gift. Return 2.`,pythonWalkthrough:`There are 2 gifts and 1 earlier purchase.
That purchase used one gift. One gift remains.
The next purchase earns a paid item and a gift. Return 2.`,explanation:"A yes-or-no first-purchase flag alone cannot distinguish one earlier purchase from two when two gifts exist.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`gifts = 2
bought = 1
Output = 2`}],n=[{args:[2,1],want:2},{args:[2,2],want:1},{args:[2,0],want:2},{args:[0,0],want:1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
