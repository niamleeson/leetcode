const e="Every positive weight must travel in one of several consecutive loads. Return [a lower bound, a feasible upper bound] using the heaviest weight and the sum. At least one weight is supplied.\n\n**Examples**\n\n```text\nweights = [2, 5, 4]\nOutput = [5, 11]\n```\n\n```text\nweights = [4]\nOutput = [4, 4]\n```",t=[{title:"Pick the legal capacity bounds",intuition:"At the high endpoint even a single load succeeds.",approach:"Use the maximum individual shipment weight as the lower bound and the total weight as the upper bound.",hints:["Allow at least enough capacity for the heaviest item."],code:`function solve(weights) {
    let low = 0;
    let high = 0;
    for (const w of weights) {
        low = Math.max(low, w);
        high += w;
    }
    return [low, high];
}`,pythonCode:`def solve(weights):
    return [max(weights), sum(weights)]`,englishPseudocode:{javascript:`FUNCTION pick the legal capacity bounds
    Allow at least enough capacity for the heaviest item.
    Use enough for all items as the feasible upper bound.
    Return the bracket.`,python:`FUNCTION pick the legal capacity bounds
    Allow at least enough capacity for the heaviest item.
    Use enough for all items as the feasible upper bound.
    Return the bracket.`},walkthrough:`1. Weights 2, 5 and 4 require capacity at least 5.
2. Putting everything into one load needs 11. Return [5, 11].`,pythonWalkthrough:`1. Weights 2, 5 and 4 require capacity at least 5.
2. Putting everything into one load needs 11. Return [5, 11].`,explanation:"Trying a capacity smaller than the heaviest indivisible package will always fail.",timeComplexity:"O(N + 1)",spaceComplexity:"O(1)",variables:{N:"Number of lengths in the input."},example:`weights = [2, 5, 4]
Output = [5, 11]`}],n=[{args:[[2,5,4]],want:[5,11]},{args:[[4]],want:[4,4]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
