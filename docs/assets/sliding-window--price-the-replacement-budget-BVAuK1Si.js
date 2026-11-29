const t=`A nonempty window contains only the letters a, b and c. Given their three counts, return the fewest letters to change so every position holds the same letter.

**Examples**

\`\`\`text
a = 2
b = 3
c = 1
Output = 3
\`\`\`

\`\`\`text
a = 0
b = 4
c = 0
Output = 0
\`\`\``,e=[{title:"Price the replacement budget",intuition:"The most frequent existing letter saves the greatest number of replacements. Every position containing another letter must change.",approach:"Count how many positions the window contains. Return the number that must change.",hints:["For a proposed final letter, which positions already match it?"],code:`function solve(a, b, c) {
    const width = a + b + c;
    const keep = Math.max(a, b, c);
    return width - keep;
}`,pythonCode:`def solve(a, b, c):
    width = a + b + c
    keep = max(a, b, c)
    return width - keep`,englishPseudocode:{javascript:`FUNCTION price the replacement budget
    Count how many positions the window contains
    Find how many can stay by choosing the most frequent letter
    Return the number that must change`,python:`FUNCTION price the replacement budget
    Count how many positions the window contains
    Find how many can stay by choosing the most frequent letter
    Return the number that must change`},walkthrough:`Counts [2, 3, 1] cover six positions.
Keep the three b positions.
Change the two a positions and one c position. Return 3.`,pythonWalkthrough:`Counts [2, 3, 1] cover six positions.
Keep the three b positions.
Change the two a positions and one c position. Return 3.`,explanation:"A window can be made uniform within a budget exactly when this minimum replacement cost fits the budget.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 3
c = 1
Output = 3`}],n=[{args:[2,3,1],want:3},{args:[0,4,0],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
