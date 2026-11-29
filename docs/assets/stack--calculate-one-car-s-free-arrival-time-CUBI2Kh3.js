const e=`A car begins at position below target and maintains a positive speed. Ignoring other cars, return its time to reach the target, including fractional times.

**Examples**

\`\`\`text
target = 12
position = 7
speed = 2
Output = 2.5
\`\`\`

\`\`\`text
target = 10
position = 6
speed = 4
Output = 1
\`\`\``,t=[{title:"Calculate one car’s free arrival time",intuition:"Position tells you who starts in front. Remaining time tells you whether someone behind catches up.",approach:"Compute remaining distance before dividing by speed.",hints:["Cars at different starting positions have different distances left to travel."],code:`function solve(target, position, speed) {
    return (target - position) / speed;
}`,pythonCode:`def solve(target, position, speed):
    return (target-position)/speed`,englishPseudocode:{javascript:`FUNCTION measure a car’s free travel time
    Find how far remains from the starting position
    Divide the remaining distance by distance traveled per unit time
    Return the unrestricted arrival time`,python:`FUNCTION measure a car’s free travel time
    Find how far remains from the starting position
    Divide the remaining distance by distance traveled per unit time
    Return the unrestricted arrival time`},walkthrough:`1. The target is 12 and the car begins at 7.
2. The remaining distance is 5. At speed 2 it takes 2.5 time units.
3. Return 2.5.`,pythonWalkthrough:`1. The target is 12 and the car begins at 7.
2. The remaining distance is 5. At speed 2 it takes 2.5 time units.
3. Return 2.5.`,explanation:"When processing cars, preserve the speed paired with each position even after sorting positions from front to back.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`target = 12
position = 7
speed = 2
Output = 2.5`}],n=[{args:[12,7,2],want:2.5},{args:[10,6,4],want:1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
