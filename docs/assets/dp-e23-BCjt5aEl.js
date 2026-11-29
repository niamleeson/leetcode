const e="Given three independent coins with specified head probabilities, return the probability of each possible number of heads.\n\n**Examples**\n\n```text\ncoins = [0.5, 0.5]\nOutput = [0.25, 0.5, 0.25]\n```\n\n```text\ncoins = [0.5, 1, 0]\nOutput = [0, 0.5, 0.5, 0]\n```",t=[{title:"Count heads after several flips",intuition:"Each previous outcome splits into a tail branch with the same head count and a head branch with one more.",approach:"Distribute the old probability mass into a new row for each coin.",hints:["Can a state with two heads send probability to a state with one head on the next toss?"],code:`function solve(coins) {
    let probs = [1];
    for (const p of coins) {
        let updated = Array(probs.length + 1).fill(0);
        for (let heads = 0; heads < probs.length; heads++) {
            updated[heads] += probs[heads] * (1 - p);
            updated[heads + 1] += probs[heads] * p;
        }
        probs = updated;
    }
    return probs;
}`,pythonCode:`def solve(coins):
    probs = [1]
    for p in coins:
        updated = [0] * (len(probs) + 1)
        for heads in range(len(probs)):
            updated[heads] += probs[heads] * (1 - p)
            updated[heads + 1] += probs[heads] * p
        probs = updated
    return probs`,englishPseudocode:{javascript:`FUNCTION build the distribution of head counts
    Begin with certainty of zero heads before any toss
    For each independent coin:
        Start an empty distribution with room for one extra head
        For each old head count, send its tail probability to the same count and its head probability to the next count
        Use the new distribution for the next flip
    Return every head-count probability`,python:`FUNCTION build the distribution of head counts
    Begin with certainty of zero heads before any toss
    For each independent coin:
        Start an empty distribution with room for one extra head
        For each old head count, send its tail probability to the same count and its head probability to the next count
        Use the new distribution for the next flip
    Return every head-count probability`},walkthrough:`Start [1].
After the first fair coin: [0.5, 0.5].
For the second, zero heads sends 0.25 to zero and 0.25 to one.
One head sends 0.25 to one and 0.25 to two.
Return [0.25, 0.5, 0.25].`,pythonWalkthrough:`Start [1].
After the first fair coin: [0.5, 0.5].
For the second, zero heads sends 0.25 to zero and 0.25 to one.
One head sends 0.25 to one and 0.25 to two.
Return [0.25, 0.5, 0.25].`,explanation:"A separate row makes each coin contribute exactly one toss. The sum of the new row remains one.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"Number of independent coins."},example:`coins = [0.5, 0.5]
Output = [0.25, 0.5, 0.25]`}],n=[{args:[[.5,.5]],want:[.25,.5,.25]},{args:[[.5,1,0]],want:[0,.5,.5,0]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
