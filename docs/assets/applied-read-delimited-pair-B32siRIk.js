const e='A text record contains exactly two signed decimal integers separated by a comma, with no spaces. Return the integers in their original order. Each field fits in a signed 32-bit integer.\n\n**Examples**\n\n```text\nrecord = "4,-3"\nOutput = [4, -3]\n```\n\n```text\nrecord = "-2,0"\nOutput = [-2, 0]\n```',t=[{title:"Read two numbers from a packed record",intuition:"The comma tells you where one numeric field ends and the next begins.",approach:"Split the record at its separator. Read each field as a signed integer. Return the two numbers in their original order.",hints:["Convert the text fields before doing arithmetic."],code:`function solve(record) {
    const [a, b] = record.split(",");
    return [Number(a), Number(b)];
}`,pythonCode:`def solve(record):
    a, b = record.split(",")
    return [int(a), int(b)]`,englishPseudocode:{javascript:`FUNCTION Read two numbers from a packed record with record
    Split the record at its separator.
    Read each field as a signed integer.
    Return the two numbers in their original order.`,python:`FUNCTION Read two numbers from a packed record with record
    Split the record at its separator.
    Read each field as a signed integer.
    Return the two numbers in their original order.`},walkthrough:`1. Split "4,-3" into "4" and "-3".
2. Convert them to numeric 4 and −3. Return [4, −3].`,pythonWalkthrough:`1. Split "4,-3" into "4" and "-3".
2. Convert them to numeric 4 and −3. Return [4, −3].`,explanation:"A fixed-format parser can rely on the delimiter instead of scanning for an optional sign.",timeComplexity:"O(C)",spaceComplexity:"O(C)",variables:{C:"number of characters in the record"},example:`record = "4,-3"
Output = [4, -3]`}],n=[{args:["4,-3"],want:[4,-3]},{args:["-2,0"],want:[-2,0]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
