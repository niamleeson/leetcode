const e='A nonempty line contains words separated by one or more spaces or tabs, possibly with surrounding whitespace. Return its fields in order, as a shell text tool would.\n\n**Examples**\n\n```text\nline = "  blue   9 "\nOutput = ["blue", "9"]\n```\n\n```text\nline = "A\\tB"\nOutput = ["A", "B"]\n```',t=[{title:"Read the fields of a line",intuition:"A run of whitespace separates fields regardless of the number of separator characters.",approach:"Remove surrounding whitespace. Split at each run of whitespace. Return the fields in input order.",hints:["Trim the surrounding whitespace before splitting."],code:`function solve(line) {
    return line.trim().split(/\\s+/);
}`,pythonCode:`def solve(line):
    return line.split()`,englishPseudocode:{javascript:`FUNCTION Read the fields of a line with line
    Remove surrounding whitespace.
    Split at each run of whitespace.
    Return the fields in input order.`,python:`FUNCTION Read the fields of a line with line
    Remove surrounding whitespace.
    Split at each run of whitespace.
    Return the fields in input order.`},walkthrough:`1. Removing the spaces at the ends leaves "blue   9".
2. The three internal spaces form one separator.
3. Return the two fields ["blue", "9"].`,pythonWalkthrough:`1. Removing the spaces at the ends leaves "blue   9".
2. The three internal spaces form one separator.
3. Return the two fields ["blue", "9"].`,explanation:"Like the default field separator in awk, the rule treats consecutive spaces and tabs as one boundary. The input contains at least one field.",timeComplexity:"O(C)",spaceComplexity:"O(C)",variables:{C:"number of characters in the line"},example:`line = "  blue   9 "
Output = ["blue", "9"]`}],n=[{args:["  blue   9 "],want:["blue","9"]},{args:["A	B"],want:["A","B"]},{args:["x"],want:["x"]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
