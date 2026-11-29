const e='Given one line without a line ending, decide if it consists of exactly three ASCII digits. Leading zeros are allowed.\n\n**Examples**\n\n```text\nline = "009"\nOutput = true\n```\n\n```text\nline = "009x"\nOutput = false\n```',t=[{title:"Does this whole line contain a three-digit code?",intuition:"A valid code must meet both the length requirement and the digit requirement.",approach:"If the line has the wrong length, reject it. For each character: If it is outside the ASCII digits, reject the line. Otherwise accept the line.",hints:["A three-digit substring inside a longer line does not qualify."],code:`function solve(line) {
    if (line.length !== 3) return false;
    for (const char of line) {
        if (char < "0" || char > "9") return false;
    }
    return true;
}`,pythonCode:`def solve(line):
    if len(line) != 3:
        return False
    for char in line:
        if char < "0" or char > "9":
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION Does this whole line contain a three-digit code? with line
    If the line has the wrong length, reject it.
    For each character:
        If it is outside the ASCII digits, reject the line.
    Otherwise accept the line.`,python:`FUNCTION Does this whole line contain a three-digit code? with line
    If the line has the wrong length, reject it.
    For each character:
        If it is outside the ASCII digits, reject the line.
    Otherwise accept the line.`},walkthrough:`1. "009" has exactly three characters.
2. The first 0 and second 0 are digits.
3. The final 9 is also a digit. Return true.`,pythonWalkthrough:`1. "009" has exactly three characters.
2. The first 0 and second 0 are digits.
3. The final 9 is also a digit. Return true.`,explanation:"The full-line check can become a filter when repeated across a file.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`line = "009"
Output = true`}],n=[{args:["009"],want:!0},{args:["009x"],want:!1},{args:["0x9"],want:!1},{args:[""],want:!1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
