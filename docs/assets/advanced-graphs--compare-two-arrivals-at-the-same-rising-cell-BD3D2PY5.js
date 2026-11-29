const e=`Two popped frontier cells have opening times first and later, with first at most later. Both can step directly into a cell of height h. Movement is instantaneous once the cell is open. Return [arrival from first, arrival from later, whether later is strictly better].

**Examples**

\`\`\`text
first = 2
later = 5
h = 4
Output = [4, 5, false]
\`\`\`

\`\`\`text
first = 2
later = 5
h = 8
Output = [8, 8, false]
\`\`\`

\`\`\`text
first = 4
later = 4
h = 1
Output = [4, 4, false]
\`\`\``,t=[{title:"Compare two arrivals at the same rising cell",intuition:"Every entrance into this cell faces the same elevation threshold. Starting from a later frontier cannot lower either that threshold or the time already spent waiting.",approach:"Compute the later of each parent’s time and the destination’s elevation for both approaches, then compare those two arrivals.",hints:["The incoming edge does not have its own height threshold. Which threshold do both parents face?"],code:`function solve(first, later, h) {
    const a = Math.max(first, h);
    const b = Math.max(later, h);
    return [a, b, b < a];
}`,pythonCode:`def solve(first, later, h):
    a = max(first, h)
    b = max(later, h)
    return [a, b, b < a]`,englishPseudocode:{javascript:`FUNCTION compare two arrivals at the same rising cell
    For the earlier frontier, wait until both its route and the cell are open
    Repeat for the later frontier and the same cell
    Return both arrival times and whether the second improves the first`,python:`FUNCTION compare two arrivals at the same rising cell
    For the earlier frontier, wait until both its route and the cell are open
    Repeat for the later frontier and the same cell
    Return both arrival times and whether the second improves the first`},walkthrough:`The first frontier opens at 2 and the later one at 5. The neighboring cell opens at height 4.
From the first frontier its earliest arrival is 4; from the later one it is 5.
5 is later than 4. Return [4,5,false].`,pythonWalkthrough:`The first frontier opens at 2 and the later one at 5. The neighboring cell opens at height 4.
From the first frontier its earliest arrival is 4; from the later one it is 5.
5 is later than 4. Return [4,5,false].`,explanation:"Swim in Rising Water can mark this cell on insertion because parents pop in nondecreasing time and the destination height is fixed. An effort based on the difference between two cells lacks that guarantee.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 2
later = 5
h = 4
Output = [4, 5, false]`}],a=[{args:[2,5,4],want:[4,5,!1]},{args:[2,5,8],want:[8,8,!1]},{args:[4,4,1],want:[4,4,!1]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
