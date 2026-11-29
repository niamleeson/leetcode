const n=`A consecutive run of readings must alternate strictly up and down. At the previous reading, up and down are the longest lengths ending in a rise or a fall. A single reading counts as length one in both directions. Given the next comparison as −1, 0, or 1, return the new [up, down].

**Examples**

\`\`\`text
up = 1
down = 4
sign = 1
Output = [5, 1]
\`\`\`

\`\`\`text
up = 3
down = 1
sign = -1
Output = [1, 4]
\`\`\`

\`\`\`text
up = 1
down = 3
sign = 0
Output = [1, 1]
\`\`\``,e=[{title:"Update both alternating endings",intuition:"A rise can continue a fall. It cannot serve as the last step of a falling run.",approach:"Read the old length for the opposite direction before resetting the length for the unused direction.",hints:["Which kind of run could have finished immediately before a rise?"],code:`function solve(up, down, sign) {
    if (sign > 0) return [down + 1, 1];
    if (sign < 0) return [1, up + 1];
    return [1, 1];
}`,pythonCode:`def solve(up, down, sign):
    if sign > 0:
        return [down + 1, 1]
    if sign < 0:
        return [1, up + 1]
    return [1, 1]`,englishPseudocode:{javascript:`FUNCTION Update both alternating endings
    If the new reading rises, extend the previous falling run and reset the falling length.
    If it falls, extend the previous rising run and reset the rising length.
    On equality, return one for both lengths.`,python:`FUNCTION Update both alternating endings
    If the new reading rises, extend the previous falling run and reset the falling length.
    If it falls, extend the previous rising run and reset the rising length.
    On equality, return one for both lengths.`},walkthrough:`After [4, 2, 5, 1], the last step falls. The supplied lengths are [1, 4].
A new rise extends the four-reading fall-ending run to five readings.
No fall ends at the new reading. Return [5, 1].`,pythonWalkthrough:`After [4, 2, 5, 1], the last step falls. The supplied lengths are [1, 4].
A new rise extends the four-reading fall-ending run to five readings.
No fall ends at the new reading. Return [5, 1].`,explanation:"Storing a separate length for each ending lets one comparison determine the new state. Equal neighbors break both directions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`up = 1
down = 4
sign = 1
Output = [5, 1]`}],t=[{args:[1,4,1],want:[5,1]},{args:[3,1,-1],want:[1,4]},{args:[1,3,0],want:[1,1]}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
