const e=`Write solve(a, b). Keep integers a and b and choose an integer x from −100,000 through 100,000 to maximize a × b × x. Return [x, product]. If the maximum is zero use x = 0. The two given values also lie in that range.

**Examples**

\`\`\`text
a = -3
b = 5
Output = [-100000, 1500000]
\`\`\`

The kept pair has a negative product. Choosing a negative replacement makes the final product positive.

\`\`\`text
a = -4
b = -2
Output = [100000, 800000]
\`\`\`

Two negatives give a positive pair, which benefits from the largest positive replacement.`,t={question:"Once the two retained positions are fixed, which end of the allowed interval maximizes the answer?",answer:"The sign of a × b determines the winning endpoint. A positive pair uses +100,000, and a negative pair uses −100,000. A zero pair produces zero for every choice."},n=[{title:"Choose the best signed replacement",intuition:"With two values fixed, multiplying by x is a straight-line function. Its slope is the product of the kept pair.",approach:"Compute the pair product, handle zero, then pick the allowed endpoint with the same sign as that product.",hints:["Try x = −100,000 and x = 100,000 when the pair multiplies to −6."],explanation:"The greatest achievable magnitude from this pair is |a| × |b| × 100,000. Both signs are allowed, so that magnitude can always be positive unless a kept value is zero. The next lesson chooses which two positions to keep.",code:`function solve(a, b) {
    const pair = a * b;
    if (pair === 0) return [0, 0];
    const x = pair > 0 ? 100000 : -100000;
    return [x, pair * x];
}`,pythonCode:`def solve(a, b):
    pair = a * b
    if pair == 0:
        return [0, 0]
    x = 100000 if pair > 0 else -100000
    return [x, pair * x]`,englishPseudocode:{javascript:`FUNCTION choose a replacement sign
    Multiply the two kept values
    IF the product is zero, return two zeros
    Choose the allowed endpoint with the same sign as the product
    RETURN that endpoint and the resulting triple product`,python:`FUNCTION choose a replacement sign
    Multiply the two kept values
    IF the product is zero, return two zeros
    Choose the allowed endpoint with the same sign as the product
    RETURN that endpoint and the resulting triple product`},walkthrough:"For -3 and 5, pair = -15. Choose x = -100000. Multiplying gives 1500000, so return [-100000, 1500000].",pythonWalkthrough:"The pair product is -15. The negative branch selects -100000. The second output is (-15) × (-100000) = 1500000.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = -3
b = 5
Output = [-100000, 1500000]`}],i=[{args:[-3,5],want:[-1e5,15e5]},{args:[-4,-2],want:[1e5,8e5]},{args:[0,-9],want:[0,0]},{args:[8,2],want:[1e5,16e5]},{args:[-1e5,1e5],want:[-1e5,1e15]}],a={descriptionMarkdown:e,designCheck:t,solutions:n,cases:i};export{i as cases,a as default,e as descriptionMarkdown,t as designCheck,n as solutions};
