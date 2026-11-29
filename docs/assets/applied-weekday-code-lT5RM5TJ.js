const e=`Given a valid Gregorian date as [year, month, day] with year from 1900 to 2399, return its weekday using Monday = 0 through Sunday = 6. Use the date library. JavaScript should interpret the date in UTC.

**Examples**

\`\`\`text
year = 2024
month = 1
day = 1
Output = 0
\`\`\`

\`\`\`text
year = 2000
month = 1
day = 1
Output = 5
\`\`\``,a=[{title:"Read the weekday from a date object",intuition:"A date library knows month lengths and leap years. The only remaining decision is how weekday numbers are labeled.",approach:"Create a calendar date from the supplied year, month and day. Read its weekday from the date library. Return its weekday number on the Monday-first scale.",hints:["Python starts its weekday count at Monday. JavaScript’s UTC weekday starts at Sunday."],code:`function solve(year, month, day) {
    const date = new Date(Date.UTC(year, month - 1, day));
    const sundayFirst = date.getUTCDay();
    return (sundayFirst + 6) % 7;
}`,pythonCode:`def solve(year, month, day):
    from datetime import date
    return date(year, month, day).weekday()`,englishPseudocode:{javascript:`FUNCTION Read the weekday from a date object with year, month, day
    Create a calendar date from the supplied year, month and day.
    Read its weekday from the date library.
    Return its weekday number on the Monday-first scale.`,python:`FUNCTION Read the weekday from a date object with year, month, day
    Create a calendar date from the supplied year, month and day.
    Read its weekday from the date library.
    Return its weekday number on the Monday-first scale.`},walkthrough:`1. January 1, 2024 is Monday.
2. JavaScript reports 1 on its Sunday-first scale; moving to the Monday-first scale gives 0. Python’s weekday already gives 0.
3. Return 0.`,pythonWalkthrough:`1. January 1, 2024 is Monday.
2. JavaScript reports 1 on its Sunday-first scale; moving to the Monday-first scale gives 0. Python’s weekday already gives 0.
3. Return 0.`,explanation:"UTC in JavaScript keeps the selected calendar date independent of the browser’s local time zone.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`year = 2024
month = 1
day = 1
Output = 0`}],t=[{args:[2024,1,1],want:0},{args:[2e3,1,1],want:5},{args:[2024,1,7],want:6}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
