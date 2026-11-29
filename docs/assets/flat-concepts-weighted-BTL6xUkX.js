const t=`A spinner pays reward points with the given probability and zero otherwise. Return its expected points per spin. Probability is between zero and one.

**Examples**

\`\`\`text
probability = 0.5
reward = 6
Output = 3
\`\`\`

\`\`\`text
probability = 0
reward = 5
Output = 0
\`\`\``,e=[{title:"Weight one outcome by its chance",intuition:"In a large collection of trials, only the winning fraction earns the reward.",hints:["If half the spins earn six points, how many points per spin does that represent on average?"],approach:"Multiply the payoff by the probability of the paying outcome.",code:`function solve(probability, reward) {
    return probability * reward;
}`,pythonCode:`def solve(probability, reward):
    return probability * reward`,walkthrough:`Half the spins pay 6 and half pay 0. Across two representative spins the total is 6.
The average is 3. Return 3.`,pythonWalkthrough:`Half the spins pay 6 and half pay 0. Across two representative spins the total is 6.
The average is 3. Return 3.`,explanation:"The zero-payoff outcome contributes zero, so the one weighted contribution is the whole expectation.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION weight one outcome by its chance
    Take the share of spins that win
    Multiply that share by the points in one win
    Return its contribution to the average`,python:`FUNCTION weight one outcome by its chance
    Take the share of spins that win
    Multiply that share by the points in one win
    Return its contribution to the average`},example:`probability = 0.5
reward = 6
Output = 3`}],n=[{args:[.5,6],want:3},{args:[0,5],want:0},{args:[1,4],want:4}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
