const e=`Two distinct candidates have positive balances. A new vote differs from both. Return the two remaining balances after removing one occurrence of each candidate together with the new vote.

**Examples**

\`\`\`text
first_balance = 2
second_balance = 1
Output = [1, 0]
\`\`\`

\`\`\`text
first_balance = 1
second_balance = 4
Output = [0, 3]
\`\`\``,n=[{title:"Cancel a triple of distinct votes",intuition:"Three different values can cancel together when searching for values above one third of the total.",approach:"Cancel one occurrence from the first candidate. Return the two remaining balances.",hints:["How many votes does each candidate lose in one triple?"],code:`function solve(firstBalance, secondBalance) {
    return [firstBalance - 1, secondBalance - 1];
}`,pythonCode:`def solve(first_balance, second_balance):
    return [first_balance - 1, second_balance - 1]`,englishPseudocode:{javascript:`FUNCTION cancel a triple of distinct votes
    Cancel one occurrence from the first candidate
    Cancel one from the second candidate alongside the new vote
    Return the two remaining balances`,python:`FUNCTION cancel a triple of distinct votes
    Cancel one occurrence from the first candidate
    Cancel one from the second candidate alongside the new vote
    Return the two remaining balances`},walkthrough:`The first candidate has 2 saved votes, the second has 1.
A third distinct vote cancels one from each saved pile.
Return [1, 0].`,pythonWalkthrough:`The first candidate has 2 saved votes, the second has 1.
A third distinct vote cancels one from each saved pile.
Return [1, 0].`,explanation:"Removing triples cannot eliminate every occurrence of an element above one third. Candidates still need their actual frequencies verified.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first_balance = 2
second_balance = 1
Output = [1, 0]`}],t=[{args:[2,1],want:[1,0]},{args:[1,4],want:[0,3]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
