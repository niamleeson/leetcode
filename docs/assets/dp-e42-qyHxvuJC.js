const t=`For each of the four arrival patterns of a two-cell column, list every way to finish the column and its outgoing pattern.

Call once for each two-Boolean arrival [upper, lower]. Each returned entry is [new placements, outgoing marks]. A following column is available.

**Examples**

\`\`\`text
arrival = [false, false]
Output = [[["vertical"], [false, false]], [["top horizontal", "bottom horizontal"], [true, true]]]
\`\`\`

\`\`\`text
arrival = [true, false]
Output = [[["bottom horizontal"], [false, true]]]
\`\`\`

\`\`\`text
arrival = [false, true]
Output = [[["top horizontal"], [true, false]]]
\`\`\``,o=[{title:"List the possible transitions",intuition:"The incoming upper and lower marks determine exactly which cells still need a domino. For this two-row board there are just four arrival patterns.",approach:"Handle the four upper-and-lower arrival patterns individually. For each, record the new domino placements and the exact cells they carry forward.",hints:["If the current column is empty, which placement covers the first cell either vertically or horizontally?"],code:`function solve(arrival) {
    const [top, bottom] = arrival;
    if (top && bottom) return [[[], [false, false]]];
    if (top) return [[["bottom horizontal"], [false, true]]];
    if (bottom) return [[["top horizontal"], [true, false]]];
    return [
        [["vertical"], [false, false]],
        [["top horizontal", "bottom horizontal"], [true, true]]
    ];
}`,pythonCode:`def solve(arrival):
    top, bottom = arrival
    if top and bottom:
        return [[[], [False, False]]]
    if top:
        return [[["bottom horizontal"], [False, True]]]
    if bottom:
        return [[["top horizontal"], [True, False]]]
    return [
        [["vertical"], [False, False]],
        [["top horizontal", "bottom horizontal"], [True, True]]
    ]`,englishPseudocode:{javascript:`FUNCTION list the possible transitions
    Read the two occupied marks
    If both are full, return one way with no new dominoes and no outgoing marks
    If only one is full, extend a horizontal domino from the other row
    If both are empty, return the two completions:
        Place a single vertical domino and carry no occupancy
        Place two horizontal dominoes and carry both rows occupied`,python:`FUNCTION list the possible transitions
    Read the two occupied marks
    If both are full, return one way with no new dominoes and no outgoing marks
    If only one is full, extend a horizontal domino from the other row
    If both are empty, return the two completions:
        Place a single vertical domino and carry no occupancy
        Place two horizontal dominoes and carry both rows occupied`},walkthrough:`With [false,false], first stand one vertical domino across the two cells.
Neither outgoing cell is occupied.
Alternatively lay a top horizontal and a bottom horizontal, marking both cells of the next column.
These are the two completions and their corresponding marks.`,pythonWalkthrough:`With [false,false], first stand one vertical domino across the two cells.
Neither outgoing cell is occupied.
Alternatively lay a top horizontal and a bottom horizontal, marking both cells of the next column.
These are the two completions and their corresponding marks.`,explanation:"Every completion covers the first free cell vertically or horizontally. On a two-cell column this choice either finishes the column or forces the final horizontal domino, so the resulting list is exhaustive.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`arrival = [false, false]
Output = [[["vertical"], [false, false]], [["top horizontal", "bottom horizontal"], [true, true]]]`}],e=[{args:[[!1,!1]],want:[[["vertical"],[!1,!1]],[["top horizontal","bottom horizontal"],[!0,!0]]]},{args:[[!0,!1]],want:[[["bottom horizontal"],[!1,!0]]]},{args:[[!1,!0]],want:[[["top horizontal"],[!0,!1]]]},{args:[[!0,!0]],want:[[[],[!1,!1]]]}],n={descriptionMarkdown:t,solutions:o,cases:e};export{e as cases,n as default,t as descriptionMarkdown,o as solutions};
