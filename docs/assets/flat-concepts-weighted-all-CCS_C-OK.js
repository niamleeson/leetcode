const e=`A game ends in exactly one of the listed outcomes. probs and rewards have equal positive length; probabilities sum to one. Return the expected reward.

**Examples**

\`\`\`text
probs = [0.25, 0.75]
rewards = [8, 4]
Output = 5
\`\`\`

\`\`\`text
probs = [1]
rewards = [0]
Output = 0
\`\`\``,t=[{title:"Combine the rewards of exclusive outcomes",intuition:"Each possible outcome contributes its own probability times its reward to the long-run average.",hints:["Do you add the weighted contributions or multiply the rewards together?"],approach:"Pair each outcome with its own payoff, weight it, then add the contributions.",code:`function solve(probs, rewards) {
    let average = 0;
    for (let i = 0; i < probs.length; i++) average += probs[i] * rewards[i];
    return average;
}`,pythonCode:`def solve(probs, rewards):
    return sum(p * reward for p, reward in zip(probs, rewards))`,walkthrough:`With probabilities [0.25, 0.75] and rewards [8, 4], the first outcome contributes 2 and the second 3.
The expected reward is 5.`,pythonWalkthrough:`With probabilities [0.25, 0.75] and rewards [8, 4], the first outcome contributes 2 and the second 3.
The expected reward is 5.`,explanation:"An expected reward can lie between actual payouts. The same weighted sum combines conditional success probabilities when the rewards themselves are probabilities.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"number of mutually exclusive outcomes"},englishPseudocode:{javascript:`FUNCTION combine the rewards of exclusive outcomes
    Begin with zero expected points
    For each mutually exclusive outcome:
        Add its probability times its reward
    Return the total expected reward`,python:`FUNCTION combine the rewards of exclusive outcomes
    Begin with zero expected points
    For each mutually exclusive outcome:
        Add its probability times its reward
    Return the total expected reward`},example:`probs = [0.25, 0.75]
rewards = [8, 4]
Output = 5`}],o=[{args:[[.25,.75],[8,4]],want:5},{args:[[1],[0]],want:0},{args:[[0,1],[20,3]],want:3}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
