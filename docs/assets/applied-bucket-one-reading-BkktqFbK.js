const e='A gauge uses LOW below 3, OK from 3 through 7, and HIGH above 7. Return the label for the given integer reading.\n\n**Examples**\n\n```text\nreading = 3\nOutput = "OK"\n```\n\n```text\nreading = 8\nOutput = "HIGH"\n```',n=[{title:"Classify a reading with exclusive thresholds",intuition:"Ordered thresholds divide every possible reading into exactly one region.",approach:"If the reading is below three, return LOW. If it is at most seven, return OK. Return HIGH for everything above seven.",hints:["After ruling out readings below 3, the next check only needs the upper boundary."],code:`function solve(reading) {
    if (reading < 3) return "LOW";
    if (reading <= 7) return "OK";
    return "HIGH";
}`,pythonCode:`def solve(reading):
    if reading < 3:
        return "LOW"
    if reading <= 7:
        return "OK"
    return "HIGH"`,englishPseudocode:{javascript:`FUNCTION Classify a reading with exclusive thresholds with reading
    If the reading is below three, return LOW.
    If it is at most seven, return OK.
    Return HIGH for everything above seven.`,python:`FUNCTION Classify a reading with exclusive thresholds with reading
    If the reading is below three, return LOW.
    If it is at most seven, return OK.
    Return HIGH for everything above seven.`},walkthrough:`1. Reading 3 is outside the low region.
2. It is at most 7 and falls inside the middle region. Return "OK".`,pythonWalkthrough:`1. Reading 3 is outside the low region.
2. It is at most 7 and falls inside the middle region. Return "OK".`,explanation:"Applying thresholds in order makes the remaining cases narrower after each check.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`reading = 3
Output = "OK"`}],t=[{args:[3],want:"OK"},{args:[8],want:"HIGH"},{args:[2],want:"LOW"},{args:[7],want:"OK"}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
