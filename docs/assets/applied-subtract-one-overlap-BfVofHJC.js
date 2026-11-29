const e=`A blue region contains blue cells and a gold region contains gold cells. Exactly shared cells belong to both. Given the three nonnegative counts, return the number of different cells covered. The shared count never exceeds either region.

**Examples**

\`\`\`text
blue = 4
gold = 3
shared = 1
Output = 6
\`\`\`

\`\`\`text
blue = 2
gold = 2
shared = 2
Output = 2
\`\`\``,n=[{title:"Count a square shared by two regions once",intuition:"Adding the two region sizes counts their shared cells twice.",approach:"Add both region counts. Remove one extra copy of each shared cell. Return the remaining count.",hints:["How many copies of each shared cell should you keep?"],code:`function solve(blue, gold, shared) {
    return blue + gold - shared;
}`,pythonCode:`def solve(blue, gold, shared):
    return blue + gold - shared`,englishPseudocode:{javascript:`FUNCTION Count a square shared by two regions once with blue, gold, shared
    Add both region counts.
    Remove one extra copy of each shared cell.
    Return the remaining count.`,python:`FUNCTION Count a square shared by two regions once with blue, gold, shared
    Add both region counts.
    Remove one extra copy of each shared cell.
    Return the remaining count.`},walkthrough:`1. Adding 4 blue cells and 3 gold cells counts 7 cell appearances.
2. One shared cell appears twice. Subtract its extra copy.
3. Return 6 different cells.`,pythonWalkthrough:`1. Adding 4 blue cells and 3 gold cells counts 7 cell appearances.
2. One shared cell appears twice. Subtract its extra copy.
3. Return 6 different cells.`,explanation:"Overlapping regions require a correction whenever their contributions are added together.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`blue = 4
gold = 3
shared = 1
Output = 6`}],t=[{args:[4,3,1],want:6},{args:[2,2,2],want:2},{args:[1,1,0],want:2}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
