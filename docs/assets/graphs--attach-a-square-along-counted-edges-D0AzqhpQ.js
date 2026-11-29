const e=`Land squares are being counted in row-major order. A new land square has four sides. Given booleans telling whether land already touches it above and on the left, return the change in total perimeter.

**Examples**

\`\`\`text
above = true
left = false
Output = 2
\`\`\`

\`\`\`text
above = true
left = true
Output = 0
\`\`\`

\`\`\`text
above = false
left = false
Output = 4
\`\`\``,n=[{title:"Attach a square along counted edges",intuition:"A shared edge hides one side of the new square and one previously counted side of its neighbor.",approach:"Start with four new sides and subtract two for every shared edge to a previously counted neighbor.",hints:["How many exposed sides disappear when two separate squares touch?"],code:`function solve(above, left) {
    let change = 4;
    if (above) {
        change -= 2;
    }
    if (left) {
        change -= 2;
    }
    return change;
}`,pythonCode:`def solve(above, left):
    change = 4
    if above:
        change -= 2
    if left:
        change -= 2
    return change`,englishPseudocode:{javascript:`FUNCTION attach a square along counted edges
    Begin with the four sides of a new square
    If land touches above, cancel both touching sides
    If land touches the left, cancel those two sides too
    Return the net change`,python:`FUNCTION attach a square along counted edges
    Begin with the four sides of a new square
    If land touches above, cancel both touching sides
    If land touches the left, cancel those two sides too
    Return the net change`},walkthrough:`Start with 4 potential sides. Land is present above, so remove the two touching sides, leaving 2.
There is no land on the left, so nothing else changes.
Return a perimeter increase of 2.`,pythonWalkthrough:`Start with 4 potential sides. Land is present above, so remove the two touching sides, leaving 2.
There is no land on the left, so nothing else changes.
Return a perimeter increase of 2.`,explanation:"Above and left are the already processed sides. Any future neighbor will take care of its shared edge when it is added.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`above = true
left = false
Output = 2`}],t=[{args:[!0,!1],want:2},{args:[!0,!0],want:0},{args:[!1,!1],want:4}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
