const e=`Given a valid Gregorian date [year, month, day] from 1900 through 2399, return the date one day later as [year, month, day]. Let the standard date library handle month and year rollover. Use UTC calendar fields in JavaScript.

**Examples**

\`\`\`text
year = 2024
month = 2
day = 28
Output = [2024, 2, 29]
\`\`\`

\`\`\`text
year = 2023
month = 2
day = 28
Output = [2023, 3, 1]
\`\`\``,a=[{title:"Advance one calendar day",intuition:"A calendar operation can cross a month or a year. Reading all three fields back lets the library supply the correct rollover.",approach:"Build a date from the three fields. Advance it by one calendar day. Return the new year, month and day.",hints:["December 31 should change more than the day field."],code:`function solve(year, month, day) {
    const date = new Date(Date.UTC(year, month - 1, day));
    date.setUTCDate(date.getUTCDate() + 1);
    return [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()];
}`,pythonCode:`def solve(year, month, day):
    from datetime import date, timedelta
    tomorrow = date(year, month, day) + timedelta(days=1)
    return [tomorrow.year, tomorrow.month, tomorrow.day]`,englishPseudocode:{javascript:`FUNCTION Advance one calendar day with year, month, day
    Build a date from the three fields.
    Advance it by one calendar day.
    Return the new year, month and day.`,python:`FUNCTION Advance one calendar day with year, month, day
    Build a date from the three fields.
    Advance it by one calendar day.
    Return the new year, month and day.`},walkthrough:`1. Start at February 28, 2024.
2. The calendar includes February 29 in that leap year.
3. Return [2024, 2, 29].`,pythonWalkthrough:`1. Start at February 28, 2024.
2. The calendar includes February 29 in that leap year.
3. Return [2024, 2, 29].`,explanation:"The date-library solution handles Gregorian rules internally. The earlier table and leap-day exercises show what the library is accounting for.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`year = 2024
month = 2
day = 28
Output = [2024, 2, 29]`}],t=[{args:[2024,2,28],want:[2024,2,29]},{args:[2023,2,28],want:[2023,3,1]},{args:[2024,12,31],want:[2025,1,1]}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
