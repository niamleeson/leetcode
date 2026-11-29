const e='Names in a line appear from earliest arrival to latest. Return the name to serve first, or null if the line is empty. Names are nonempty strings.\n\n**Examples**\n\n```text\nline = ["Ava", "Bo"]\nOutput = "Ava"\n```\n\n```text\nline = []\nOutput = null\n```',n=[{title:"Take the next person from one queue",intuition:"A queue gives priority to the person who arrived earliest.",approach:"If the line is empty, report that nobody can be served. Otherwise return the name at the front.",hints:["Which end represents earliest arrival?"],code:`function solve(line) {
    if (line.length === 0) return null;
    return line[0];
}`,pythonCode:`def solve(line):
    if not line:
        return None
    return line[0]`,englishPseudocode:{javascript:`FUNCTION Take the next person from one queue with line
    If the line is empty, report that nobody can be served.
    Otherwise return the name at the front.`,python:`FUNCTION Take the next person from one queue with line
    If the line is empty, report that nobody can be served.
    Otherwise return the name at the front.`},walkthrough:`1. Ava arrived before Bo.
2. The line contains both names. Read its first name and return "Ava".`,pythonWalkthrough:`1. Ava arrived before Bo.
2. The line contains both names. Read its first name and return "Ava".`,explanation:"The next person is available at the front without scanning or changing the queue.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`line = ["Ava", "Bo"]
Output = "Ava"`}],t=[{args:[["Ava","Bo"]],want:"Ava"},{args:[[]],want:null},{args:[["Bo"]],want:"Bo"}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
