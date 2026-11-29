const t="The list holds successive directed ratios from the start variable to the end variable. Return their product. An empty path stays at the start.\n\n**Examples**\n\n```text\nweights = [2, 3, 0.5]\nOutput = 3\n```\n\n```text\nweights = []\nOutput = 1\n```",e=[{title:"Multiply ratios along a path",intuition:"In successive ratios, each intermediate variable cancels out.",approach:"Start with the identity ratio and multiply in one directed edge weight at a time.",hints:["What remains after multiplying A/B by B/C?"],code:`function solve(weights) {
    let ratio = 1;
    for (const weight of weights) ratio *= weight;
    return ratio;
}`,pythonCode:`def solve(weights):
    ratio = 1
    for weight in weights:
        ratio *= weight
    return ratio`,englishPseudocode:{javascript:`FUNCTION multiply ratios along a path
    Begin with a ratio of one for the empty path
    For each traversed edge:
        Multiply the running ratio by that edge’s weight
    Return the ratio from start to end`,python:`FUNCTION multiply ratios along a path
    Begin with a ratio of one for the empty path
    For each traversed edge:
        Multiply the running ratio by that edge’s weight
    Return the ratio from start to end`},walkthrough:`For A/B = 2, B/C = 3 and C/D = 0.5, the running A-to-current ratios are 1, 2, 6 and 3.
Return 3 for A/D.`,pythonWalkthrough:`For A/B = 2, B/C = 3 and C/D = 0.5, the running A-to-current ratios are 1, 2, 6 and 3.
Return 3 for A/D.`,explanation:"Carrying this product through an ordinary DFS or BFS evaluates any query with a connecting path.",timeComplexity:"O(E)",spaceComplexity:"O(1)",variables:{E:"number of edges along the supplied path"},example:`weights = [2, 3, 0.5]
Output = 3`}],n=[{args:[[2,3,.5]],want:3},{args:[[]],want:1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
