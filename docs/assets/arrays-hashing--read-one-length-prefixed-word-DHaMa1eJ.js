const e='A string begins with a decimal length, a # marker, and that many ASCII characters. Return the first word, ignoring any later records. Assume the encoding is valid.\n\n**Examples**\n\n```text\ntext = "3#a#b1#z"\nOutput = "a#b"\n```\n\n```text\ntext = "0#2#ab"\nOutput = ""\n```\n\n```text\ntext = "10#abcdefghij"\nOutput = "abcdefghij"\n```',t=[{title:"Read one length-prefixed word",intuition:"The marker ends only the length field. Once the length is known, a marker inside the word is ordinary data.",approach:"Locate the marker after the decimal length. Return exactly that many characters.",hints:["Where does the payload end if it contains its own marker?"],code:`function solve(text) {
    const marker = text.indexOf("#");
    const size = Number(text.slice(0, marker));
    const start = marker + 1;
    return text.slice(start, start + size);
}`,pythonCode:`def solve(text):
    marker = text.index("#")
    size = int(text[:marker])
    start = marker + 1
    return text[start:start + size]`,englishPseudocode:{javascript:`FUNCTION read one length-prefixed word
    Locate the marker after the decimal length
    Read the length written before the marker
    Start just after the marker
    Return exactly that many characters`,python:`FUNCTION read one length-prefixed word
    Locate the marker after the decimal length
    Read the length written before the marker
    Start just after the marker
    Return exactly that many characters`},walkthrough:`In 3#a#b1#z the first marker is at index 1, so the length is 3.
Read a, #, b from the next three positions.
Return a#b and leave the next record untouched.`,pythonWalkthrough:`In 3#a#b1#z the first marker is at index 1, so the length is 3.
Read a, #, b from the next three positions.
Return a#b and leave the next record untouched.`,explanation:"Counting payload characters gives a unique boundary even for empty strings and words containing the delimiter.",timeComplexity:"O(D + L)",spaceComplexity:"O(D + L)",variables:{D:"Number of length digits.",L:"Number of characters in the returned word, including any marker characters."},example:`text = "3#a#b1#z"
Output = "a#b"`}],n=[{args:["3#a#b1#z"],want:"a#b"},{args:["0#2#ab"],want:""},{args:["10#abcdefghij"],want:"abcdefghij"}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
