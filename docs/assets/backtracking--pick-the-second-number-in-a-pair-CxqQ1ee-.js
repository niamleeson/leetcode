const e=`Choose two distinct values in increasing order from 1 through n. Given the first choice, list every valid second choice.

**Examples**

\`\`\`text
n = 5
first = 2
Output = [3, 4, 5]
\`\`\`

\`\`\`text
n = 3
first = 3
Output = []
\`\`\``,n=[{title:"Pick the second number in a pair",intuition:"Increasing order gives every unordered combination a single spelling.",approach:"Begin after the first value and list the remaining larger candidates.",hints:["Could 2 followed by 1 duplicate a pair found elsewhere?"],code:`function solve(n, first) {
    const choices = [];
    for (let x = first + 1; x <= n; x++) choices.push(x);
    return choices;
}`,pythonCode:`def solve(n, first):
    return list(range(first + 1, n + 1))`,englishPseudocode:{javascript:`FUNCTION pick the second number in a pair
    Start immediately after the first chosen number
    Collect each larger number through the upper bound
    Return the candidate second choices`,python:`FUNCTION pick the second number in a pair
    Start immediately after the first chosen number
    Collect each larger number through the upper bound
    Return the candidate second choices`},walkthrough:`First 2, upper bound 5.
Values 1 and 2 are unavailable.
Values 3,4,5 are eligible.
Return [3,4,5].`,pythonWalkthrough:`First 2, upper bound 5.
Values 1 and 2 are unavailable.
Values 3,4,5 are eligible.
Return [3,4,5].`,explanation:"The same starting boundary can be passed to each deeper choice until the desired size is reached.",timeComplexity:"O(K + 1)",spaceComplexity:"O(K)",variables:{K:"number of eligible second choices"},example:`n = 5
first = 2
Output = [3, 4, 5]`}],t=[{args:[5,2],want:[3,4,5]},{args:[3,3],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
