const t=`You started at index start with a nonnegative tank and have just reached station i. Its net gain can be negative. Return [candidate start, updated tank], restarting after i if the trip fails here. All previous prefix balances since start were nonnegative.

**Examples**

\`\`\`text
start = 0
tank = 1
i = 2
gain = -3
Output = [3, 0]
\`\`\`

\`\`\`text
start = 2
tank = 3
i = 4
gain = -2
Output = [2, 1]
\`\`\``,n=[{title:"Restart after an empty tank",intuition:"A negative balance rules out each start in the attempted stretch.",approach:"Apply the net gas change. Otherwise keep the current start and tank.",hints:["Starting later inside this stretch discards a nonnegative amount of saved fuel."],code:`function solve(start, tank, i, gain) {
    const balance = tank + gain;
    if (balance < 0) return [i + 1, 0];
    return [start, balance];
}`,pythonCode:`def solve(start, tank, i, gain):
    balance = tank + gain
    if balance < 0:
        return [i + 1, 0]
    return [start, balance]`,englishPseudocode:{javascript:`FUNCTION Restart after an empty tank
    Apply the net gas change.
    If the tank falls below zero, start the next attempt at the following station with an empty tank.
    Otherwise keep the current start and tank.`,python:`FUNCTION Restart after an empty tank
    Apply the net gas change.
    If the tank falls below zero, start the next attempt at the following station with an empty tank.
    Otherwise keep the current start and tank.`},walkthrough:`Start 0 reaches station 2 with one unit.
Net gain −3 brings the balance to −2.
The new candidate is 3 with an empty tank.`,pythonWalkthrough:`Start 0 reaches station 2 with one unit.
Net gain −3 brings the balance to −2.
The new candidate is 3 with an empty tank.`,explanation:"Every suffix ending at this failure starts with at most the fuel the original attempt had there.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 0
tank = 1
i = 2
gain = -3
Output = [3, 0]`}],a=[{args:[0,1,2,-3],want:[3,0]},{args:[2,3,4,-2],want:[2,1]}],e={descriptionMarkdown:t,solutions:n,cases:a};export{a as cases,e as default,t as descriptionMarkdown,n as solutions};
