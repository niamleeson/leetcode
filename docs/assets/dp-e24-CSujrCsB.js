const t="Reuse the distribution from the previous exercise and add the entries with more heads than tails.\n\n**Examples**\n\n```text\nprobs = [0.125, 0.375, 0.375, 0.125]\nOutput = 0.5\n```\n\n```text\nprobs = [0.25, 0.5, 0.25]\nOutput = 0.25\n```",e=[{title:"Find the probability of a majority",intuition:"The distribution already groups disjoint outcomes by their number of heads. Only counts above half are a strict majority.",approach:"Add the distribution entries for head counts strictly above half the number of flips.",hints:["For an even number of flips, does exactly half qualify?"],code:`function solve(probs) {
    let coins = probs.length - 1;
    let total = 0;
    for (let heads = (Math.floor(coins / 2)) + 1; heads < probs.length; heads++) {
        total += probs[heads];
    }
    return total;
}`,pythonCode:`def solve(probs):
    coins = len(probs) - 1
    total = 0
    for heads in range(coins // 2 + 1, len(probs)):
        total += probs[heads]
    return total`,englishPseudocode:{javascript:`FUNCTION find the chance of a head majority
    Infer the number of flips from the distribution
    Starting at the smallest strict majority, add the probability of every qualifying count
    Return the total`,python:`FUNCTION find the chance of a head majority
    Infer the number of flips from the distribution
    Starting at the smallest strict majority, add the probability of every qualifying count
    Return the total`},walkthrough:`Four slots mean three coins.
Two and three heads form a majority.
Their chances are 0.375 and 0.125.
Return 0.5.`,pythonWalkthrough:`Four slots mean three coins.
Two and three heads form a majority.
Their chances are 0.375 and 0.125.
Return 0.5.`,explanation:"The first qualifying count is the first integer above half. Every larger count qualifies as well.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of coins."},example:`probs = [0.125, 0.375, 0.375, 0.125]
Output = 0.5`}],n=[{args:[[.125,.375,.375,.125]],want:.5},{args:[[.25,.5,.25]],want:.25}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
