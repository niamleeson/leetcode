const e=`Three cars are listed from nearest to farthest from the target. Their free arrival times are front, middle and back. The middle car catches the front car (middle ≤ front). Return whether the back car also joins this fleet by the target.

**Examples**

\`\`\`text
front = 4
middle = 2
back = 3
Output = true
\`\`\`

\`\`\`text
front = 4
middle = 2
back = 5
Output = false
\`\`\`

\`\`\`text
front = 4
middle = 4
back = 4
Output = true
\`\`\``,t=[{title:"Ignore the speed of a car that already joined",intuition:"A car that joins a fleet loses the ability to pass and arrive at its faster free time.",approach:"Compare the back car with the effective fleet time instead of the middle car’s original free time.",hints:["Which car sets the arrival time for the first two once they merge?"],code:`function solve(front, middle, back) {
    let fleetTime = front;
    return back <= fleetTime;
}`,pythonCode:`def solve(front, middle, back):
    fleetTime = front
    return back <= fleetTime`,englishPseudocode:{javascript:`FUNCTION compare a third car with a merged fleet
    The middle car adopts the front car’s arrival time after joining
    Use that fleet time as the effective time of the car ahead
    Return whether the back car can catch this fleet`,python:`FUNCTION compare a third car with a merged fleet
    The middle car adopts the front car’s arrival time after joining
    Use that fleet time as the effective time of the car ahead
    Return whether the back car can catch this fleet`},walkthrough:`1. Free times in front-to-back order are [4,2,3].
2. The middle car joins the front and must arrive at time 4.
3. The back car’s free time 3 beats 4, so it joins as well. Return true.`,pythonWalkthrough:`1. Free times in front-to-back order are [4,2,3].
2. The middle car joins the front and must arrive at time 4.
3. The back car’s free time 3 beats 4, so it joins as well. Return true.`,explanation:"Ordering by starting position from front to back makes the next fleet ahead available when each new car is examined.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`front = 4
middle = 2
back = 3
Output = true`}],a=[{args:[4,2,3],want:!0},{args:[4,2,5],want:!1},{args:[4,4,4],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
