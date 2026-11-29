const e=`A costs 2 and gives 3 once. B costs 3 and gives 5 per copy. Identify which offer can supply a second copy with a 6-dollar budget.

**Examples**

\`\`\`text
offers = [[2, false], [3, true]]
budget = 6
Output = [1]
\`\`\`

\`\`\`text
offers = [[2, false], [3, true]]
budget = 5
Output = []
\`\`\``,t=[{title:"Give two offers different stock rules",intuition:"To buy two copies you need both permission to reuse that type and enough money for two prices. Input offers give [price, unlimited]; return the eligible zero-based type indices.",approach:"For each type check both its stock rule and the price of two copies.",hints:["Is affordability enough to take a second physical copy?"],code:`function solve(offers, budget) {
    const repeatable = [];
    for (let i = 0; i < offers.length; i++) {
        const [price, unlimited] = offers[i];
        if (unlimited && 2 * price <= budget) {
            repeatable.push(i);
        }
    }
    return repeatable;
}`,pythonCode:`def solve(offers, budget):
    repeatable = []
    for i in range(len(offers)):
        price, unlimited = offers[i]
        if unlimited and 2 * price <= budget:
            repeatable.append(i)
    return repeatable`,englishPseudocode:{javascript:`FUNCTION give two offers different stock rules
    Start with no eligible types
    For each offer:
        If stock is unlimited and two copies are affordable, record its position
    Return the eligible positions`,python:`FUNCTION give two offers different stock rules
    Start with no eligible types
    For each offer:
        If stock is unlimited and two copies are affordable, record its position
    Return the eligible positions`},walkthrough:`With [[2, false], [3, true]] and budget 6, two copies of type 0 would fit financially, but only one is stocked.
Type 1 is reusable and two copies cost 6. Record index 1.
Return [1].`,pythonWalkthrough:`With [[2, false], [3, true]] and budget 6, two copies of type 0 would fit financially, but only one is stocked.
Type 1 is reusable and two copies cost 6. Record index 1.
Return [1].`,explanation:"The answer reports which individual types can be bought twice under the supplied budget.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of offers. Space includes the eligible indices returned."},example:`offers = [[2, false], [3, true]]
budget = 6
Output = [1]`}],n=[{args:[[[2,!1],[3,!0]],6],want:[1]},{args:[[[2,!1],[3,!0]],5],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
