const e='A shell filter reads entire lines. Given an array of strings without line endings, return the lines containing exactly three ASCII digits and nothing else, preserving their order.\n\n**Examples**\n\n```text\nlines = ["012", "12", " x3", "999"]\nOutput = ["012", "999"]\n```\n\n```text\nlines = ["1234", "2a1"]\nOutput = []\n```',t=[{title:"Print lines that are exactly three digits",intuition:"A substring match would also accept a longer line. Test the complete line.",approach:"Start with an empty output. For each line: If all of it consists of three decimal digits, keep it. Return the kept lines.",hints:["Check both ends of the line."],code:`function solve(lines) {
    const kept = [];
    for (const line of lines) {
        if (/^[0-9]{3}$/.test(line)) kept.push(line);
    }
    return kept;
}`,pythonCode:`def solve(lines):
    import re
    kept = []
    for line in lines:
        if re.fullmatch(r"[0-9]{3}", line):
            kept.append(line)
    return kept`,englishPseudocode:{javascript:`FUNCTION Print lines that are exactly three digits with lines
    Start with an empty output.
    For each line:
        If all of it consists of three decimal digits, keep it.
    Return the kept lines.`,python:`FUNCTION Print lines that are exactly three digits with lines
    Start with an empty output.
    For each line:
        If all of it consists of three decimal digits, keep it.
    Return the kept lines.`},walkthrough:`1. "012" has exactly three digits, so keep it.
2. "12" is too short. Skip it.
3. " x3" contains other characters. Skip it.
4. Keep "999". Return ["012", "999"].`,pythonWalkthrough:`1. "012" has exactly three digits, so keep it.
2. "12" is too short. Skip it.
3. " x3" contains other characters. Skip it.
4. Keep "999". Return ["012", "999"].`,explanation:'This models `grep -Ex "[0-9]{3}"`. The fixed-length test inspects at most a constant number of characters per line.',timeComplexity:"O(N)",spaceComplexity:"O(K) including output references",variables:{N:"number of lines",K:"number of matching lines"},example:`lines = ["012", "12", " x3", "999"]
Output = ["012", "999"]`}],n=[{args:[["012","12"," x3","999"]],want:["012","999"]},{args:[["1234","2a1"]],want:[]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
