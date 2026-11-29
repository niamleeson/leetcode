const e="Given a Gregorian year from 1900 through 2399, return whether February has 29 days. A year divisible by four normally qualifies. A multiple of 100 qualifies only when it is also divisible by 400.\n\n**Examples**\n\n```text\nyear = 2000\nOutput = true\n```\n\n```text\nyear = 1900\nOutput = false\n```",r=[{title:"Decide whether February gets an extra day",intuition:"The four-year rule has two nested corrections. Whole centuries usually lose the leap day, except at multiples of four hundred.",approach:"If the year is divisible by four hundred, give it the extra day. If it is another century year, leave February unchanged. Otherwise return whether the regular four-year rule applies.",hints:["Test the most specific exception first."],code:`function solve(year) {
    if (year % 400 === 0) return true;
    if (year % 100 === 0) return false;
    return year % 4 === 0;
}`,pythonCode:`def solve(year):
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0`,englishPseudocode:{javascript:`FUNCTION Decide whether February gets an extra day with year
    If the year is divisible by four hundred, give it the extra day.
    If it is another century year, leave February unchanged.
    Otherwise return whether the regular four-year rule applies.`,python:`FUNCTION Decide whether February gets an extra day with year
    If the year is divisible by four hundred, give it the extra day.
    If it is another century year, leave February unchanged.
    Otherwise return whether the regular four-year rule applies.`},walkthrough:`1. The year 2000 is divisible by 400.
2. The most specific exception applies. Return true.`,pythonWalkthrough:`1. The year 2000 is divisible by 400.
2. The most specific exception applies. Return true.`,explanation:"February is the only month whose length depends on the year.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`year = 2000
Output = true`}],t=[{args:[2e3],want:!0},{args:[1900],want:!1},{args:[2024],want:!0},{args:[2023],want:!1}],a={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,a as default,e as descriptionMarkdown,r as solutions};
