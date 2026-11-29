const t="At station i the signed gain covers the fuel you receive minus the cost to reach the next station. Given at least one station, start with an empty tank. Return the smallest start index that permits one full loop without a negative balance, or −1.\n\n**Examples**\n\n```text\ngains = [-2, 3, -1]\nOutput = 1\n```\n\n```text\ngains = [-1, 0]\nOutput = -1\n```",n=[{title:"Find a starting station for the whole loop",intuition:"A failed stretch rules out all starts you passed since its beginning.",approach:"Start at the first station with an empty tank. At each station add its net gain to the trip total and current tank. If the tank goes negative, discard this candidate and every intervening start. Try the following station with an empty tank. Return failure for a negative trip total. Otherwise return the surviving start.",hints:["A failed stretch rules out all starts you passed since its beginning."],code:`function solve(gains) {
    let start = 0;
    let tank = 0;
    let total = 0;
    for (let i = 0; i < gains.length; i++) {
        total += gains[i];
        tank += gains[i];
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return total < 0 ? -1 : start;
}`,pythonCode:`def solve(gains):
    start = tank = total = 0
    for i, gain in enumerate(gains):
        total += gain
        tank += gain
        if tank < 0:
            start = i + 1
            tank = 0
    return -1 if total < 0 else start`,englishPseudocode:{javascript:`FUNCTION Find a starting station for the whole loop
    Start at the first station with an empty tank.
    At each station add its net gain to the trip total and current tank.
        If the tank goes negative, discard this candidate and every intervening start. Try the following station with an empty tank.
    Return failure for a negative trip total. Otherwise return the surviving start.`,python:`FUNCTION Find a starting station for the whole loop
    Start at the first station with an empty tank.
    At each station add its net gain to the trip total and current tank.
        If the tank goes negative, discard this candidate and every intervening start. Try the following station with an empty tank.
    Return failure for a negative trip total. Otherwise return the surviving start.`},walkthrough:`1. Station 0 loses 2. Reject start 0 and empty the tank.
2. From station 1, gain 3 then lose 1, leaving 2. The loop total is 0.
3. The remaining 2 covers station 0 on the return. Start at index 1.`,pythonWalkthrough:`1. Station 0 loses 2. Reject start 0 and empty the tank.
2. From station 1, gain 3 then lose 1, leaving 2. The loop total is 0.
3. The remaining 2 covers station 0 on the return. Start at index 1.`,explanation:"Prior partial tanks along a failed stretch were nonnegative. Starting at any of those later stops would have even less fuel at the failure. With sufficient total fuel the last surviving start wraps successfully.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of stations"},example:`gains = [-2, 3, -1]
Output = 1`}],a=[{args:[[-2,3,-1]],want:1},{args:[[-1,0]],want:-1},{args:[[0]],want:0},{args:[[-2,3,0,1,-2,-3,-2]],want:-1}],e={descriptionMarkdown:t,solutions:n,cases:a};export{a as cases,e as default,t as descriptionMarkdown,n as solutions};
