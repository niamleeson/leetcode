const e=`One child may receive zero, one or two candies. Given counts for the previous children, add the entries that can make a target of three candies.

The previous row contains an entry for every amount through target.

**Examples**

\`\`\`text
previous = [2, 5, 3, 4]
target = 3
limit = 2
Output = 12
\`\`\`

\`\`\`text
previous = [1, 1]
target = 0
limit = 2
Output = 1
\`\`\``,t=[{title:"Count choices with one limit",intuition:"Choosing how many candies the new child receives uniquely fixes how many the previous children must receive.",approach:"For each allowed share for this child, add the previous count for the amount still needed.",hints:["What amount must the older children receive if the new child gets two?"],code:`function solve(previous, target, limit) {
    let ways = 0;
    for (let give = 0; give < Math.min(target, limit) + 1; give++) {
        ways += previous[target - give];
    }
    return ways;
}`,pythonCode:`def solve(previous, target, limit):
    ways = 0
    for give in range(min(target, limit) + 1):
        ways += previous[target - give]
    return ways`,englishPseudocode:{javascript:`FUNCTION count distributions for one target
    Try each affordable share from zero up to the child’s limit
        Add the known ways for the previous children to supply the remainder
    Return the sum`,python:`FUNCTION count distributions for one target
    Try each affordable share from zero up to the child’s limit
        Add the known ways for the previous children to supply the remainder
    Return the sum`},walkthrough:`Target 3 with limit 2.
Give zero: previous[3] contributes 4.
Give one: previous[2] contributes 3.
Give two: previous[1] contributes 5.
Return 12.`,pythonWalkthrough:`Target 3 with limit 2.
Give zero: previous[3] contributes 4.
Give one: previous[2] contributes 3.
Give two: previous[1] contributes 5.
Return 12.`,explanation:"Every distribution has one definite share for the new child. Those shares divide the possibilities into disjoint groups.",timeComplexity:"O(K + 1)",spaceComplexity:"O(1)",variables:{K:"Smaller of the target and child limit."},example:`previous = [2, 5, 3, 4]
target = 3
limit = 2
Output = 12`}],i=[{args:[[2,5,3,4],3,2],want:12},{args:[[1,1],0,2],want:1}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
