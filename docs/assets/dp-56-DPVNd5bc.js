const e=`Give that item a value of 3. Return the best score for an exact spend of 0, 2, and 3, distinguishing a valid zero from an impossible purchase.

**Examples**

\`\`\`text
price = 2
value = 3
target = 3
Output = null
\`\`\`

\`\`\`text
price = 2
value = 3
target = 0
Output = 0
\`\`\`

\`\`\`text
price = 2
value = 3
target = 2
Output = 3
\`\`\``,t=[{title:"Spend exactly the requested amount",intuition:"The empty selection spends exactly zero. A positive target is attainable with this single item only when it equals the price; null means impossible.",approach:"Compare the requested spending with the two totals one item can create.",hints:["What should be returned for a legal exact spend earning zero points?"],code:`function solve(price, value, target) {
    if (target === 0) {
        return 0;
    }
    if (target === price) {
        return value;
    }
    return null;
}`,pythonCode:`def solve(price, value, target):
    if target == 0:
        return 0
    if target == price:
        return value
    return None`,englishPseudocode:{javascript:`FUNCTION spend exactly the requested amount
    Return zero score for an empty target
    If the target equals the item’s price, return its score
    Otherwise return no exact purchase`,python:`FUNCTION spend exactly the requested amount
    Return zero score for an empty target
    If the target equals the item’s price, return its score
    Otherwise return no exact purchase`},walkthrough:`With price 2, value 3 and target 3, the empty selection spends 0.
Buying once spends 2, leaving 1 unspent.
Neither uses exactly 3, so return null.`,pythonWalkthrough:`With price 2, value 3 and target 3, the empty selection spends 0.
Buying once spends 2, leaving 1 unspent.
Neither uses exactly 3, so return null.`,explanation:"A missing purchase plan and a valid empty plan have different meanings to a later optimization.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`price = 2
value = 3
target = 3
Output = null`}],n=[{args:[2,3,3],want:null},{args:[2,3,0],want:0},{args:[2,3,2],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
