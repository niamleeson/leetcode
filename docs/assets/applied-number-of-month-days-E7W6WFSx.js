const n=`Given a month numbered 1 through 12 and a boolean indicating a leap year, return the number of days in the month.

**Examples**

\`\`\`text
month = 2
leap = true
Output = 29
\`\`\`

\`\`\`text
month = 2
leap = false
Output = 28
\`\`\``,e=[{title:"Look up a month in an ordinary or leap year",intuition:"Only February needs a correction to the ordinary month-length table.",approach:"If this is February in a leap year, return twenty-nine days. Otherwise look up the selected month in the ordinary month-length table. Return its number of days.",hints:["Month one should access the first table entry."],code:`function solve(month, leap) {
    if (month === 2 && leap) return 29;
    const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return days[month - 1];
}`,pythonCode:`def solve(month, leap):
    if month == 2 and leap:
        return 29
    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    return days[month - 1]`,englishPseudocode:{javascript:`FUNCTION Look up a month in an ordinary or leap year with month, leap
    If this is February in a leap year, return twenty-nine days.
    Otherwise look up the selected month in the ordinary month-length table.
    Return its number of days.`,python:`FUNCTION Look up a month in an ordinary or leap year with month, leap
    If this is February in a leap year, return twenty-nine days.
    Otherwise look up the selected month in the ordinary month-length table.
    Return its number of days.`},walkthrough:`1. Month 2 is February.
2. The leap-year flag is true. Return 29.`,pythonWalkthrough:`1. Month 2 is February.
2. The leap-year flag is true. Return 29.`,explanation:"A one-based month number selects the corresponding entry in a fixed twelve-entry table.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`month = 2
leap = true
Output = 29`}],t=[{args:[2,!0],want:29},{args:[2,!1],want:28},{args:[4,!0],want:30},{args:[12,!1],want:31}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
