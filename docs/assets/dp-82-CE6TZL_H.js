const e=`For factors [2, 3, 6], list the other entries divisible by 2. Only 6 earns this type a gift.

**Examples**

\`\`\`text
factors = [2, 3, 6]
selected = 0
Output = [6]
\`\`\`

\`\`\`text
factors = [2, 2, 4]
selected = 1
Output = [2, 4]
\`\`\`

\`\`\`text
factors = [5]
selected = 0
Output = []
\`\`\``,t=[{title:"Find the rewards of one factor",intuition:"A reward must come from another type, identified by a different index, whose positive factor is a multiple of the chosen type’s factor. Return the eligible factors in input order.",approach:"Scan every other index and keep factors that are whole multiples of the chosen factor.",hints:["Which index must be excluded even though its factor divides itself?"],code:`function solve(factors, selected) {
    const rewards = [];
    for (let i = 0; i < factors.length; i++) {
        if (i !== selected && factors[i] % factors[selected] === 0) {
            rewards.push(factors[i]);
        }
    }
    return rewards;
}`,pythonCode:`def solve(factors, selected):
    rewards = []
    for i in range(len(factors)):
        if i != selected and factors[i] % factors[selected] == 0:
            rewards.append(factors[i])
    return rewards`,englishPseudocode:{javascript:`FUNCTION find the rewards of one factor
    Visit all offer positions
        If this is a different type and its factor is divisible by the selected factor:
            Collect its factor as a reward
    Return the eligible factors`,python:`FUNCTION find the rewards of one factor
    Visit all offer positions
        If this is a different type and its factor is divisible by the selected factor:
            Collect its factor as a reward
    Return the eligible factors`},walkthrough:`Select index 0 in [2, 3, 6], so the chosen factor is 2.
Skip the chosen index. Factor 3 is not a multiple of 2; factor 6 is.
Collect 6 and return [6].`,pythonWalkthrough:`Select index 0 in [2, 3, 6], so the chosen factor is 2.
Skip the chosen index. Factor 3 is not a multiple of 2; factor 6 is.
Collect 6 and return [6].`,explanation:"A different item with the same factor still counts as a reward.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of item types. Space includes the returned factors."},example:`factors = [2, 3, 6]
selected = 0
Output = [6]`}],n=[{args:[[2,3,6],0],want:[6]},{args:[[2,2,4],1],want:[2,4]},{args:[[5],0],want:[]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
