const e=`Two robots land on different cells worth 2 and 5. Return the combined reward.

The robots are known to land in distinct cells.

**Examples**

\`\`\`text
firstReward = 2
secondReward = 5
Output = 7
\`\`\`

\`\`\`text
firstReward = 0
secondReward = 4
Output = 4
\`\`\``,n=[{title:"Score a fixed pair of landings",intuition:"Two different landing cells each contribute their full reward.",approach:"Read the two supplied rewards and add them once each.",hints:["How many different cells have been visited?"],code:`function solve(firstReward, secondReward) {
    return firstReward + secondReward;
}`,pythonCode:`def solve(firstReward, secondReward):
    return firstReward + secondReward`,englishPseudocode:{javascript:`FUNCTION score a fixed pair of landings
    Collect the reward on the first landing
    Add the reward on the distinct second landing
    Return the combined reward`,python:`FUNCTION score a fixed pair of landings
    Collect the reward on the first landing
    Add the reward on the distinct second landing
    Return the combined reward`},walkthrough:`One robot lands on a cell worth 2.
The other lands on another cell worth 5.
Collect both once for 2 + 5 = 7.`,pythonWalkthrough:`One robot lands on a cell worth 2.
The other lands on another cell worth 5.
Collect both once for 2 + 5 = 7.`,explanation:"Knowing the positions are distinct lets the two robots earn both rewards even if the numbers printed on those cells happen to match.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`firstReward = 2
secondReward = 5
Output = 7`}],t=[{args:[2,5],want:7},{args:[0,4],want:4}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
