const e=`Piles are eaten separately. At most speed bananas from one pile can be eaten in an hour. Given positive pile sizes and a positive speed, return the total hours.

**Examples**

\`\`\`text
piles = [4, 6]
speed = 3
Output = 4
\`\`\`

\`\`\`text
piles = [1, 1]
speed = 9
Output = 2
\`\`\``,n=[{title:"Count the hours for one speed",intuition:"Every unfinished pile needs its own final hour.",approach:"Round the hours for each pile upward, then add them.",hints:["Can unused time from a small pile carry into another pile?"],code:`function solve(piles, speed) {
    let hours = 0;
    for (const pile of piles) {
        hours += Math.floor(((pile + speed) - 1) / (speed));
    }
    return hours;
}`,pythonCode:`def solve(piles, speed):
    hours = 0
    for pile in piles:
        hours += (pile + speed - 1) // speed
    return hours`,englishPseudocode:{javascript:`FUNCTION measure one eating speed
    Start with no hours used
    For each pile:
        Count full hours and one extra hour for any leftovers
    Return the total across all piles`,python:`FUNCTION measure one eating speed
    Start with no hours used
    For each pile:
        Count full hours and one extra hour for any leftovers
    Return the total across all piles`},walkthrough:`1. At speed 3, a pile of 4 needs two hours.
2. A separate pile of 6 needs two more.
3. Return 4 hours.`,pythonWalkthrough:`1. At speed 3, a pile of 4 needs two hours.
2. A separate pile of 6 needs two more.
3. Return 4 hours.`,explanation:"Increasing the speed never makes a pile take longer. That makes this count a feasibility test for a search over speeds.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`piles = [4, 6]
speed = 3
Output = 4`}],s=[{args:[[4,6],3],want:4},{args:[[1,1],9],want:2}],o={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,o as default,e as descriptionMarkdown,n as solutions};
