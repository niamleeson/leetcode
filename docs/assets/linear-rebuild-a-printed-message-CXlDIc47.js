const e='Return the message produced by doubling every x, omitting every period, and keeping other lowercase ASCII letters in order.\n\n**Examples**\n\n```text\ntext = "x.a"\nOutput = "xxa"\n```\n\n```text\ntext = "..."\nOutput = ""\n```',t=[{title:"Rebuild a printed message",intuition:"Rewriting each symbol independently lets the output grow and shrink without shifting the unread input.",approach:"Append each rewritten piece to a buffer and join the pieces after the scan.",hints:["Where should the next output piece go when an earlier symbol was deleted?"],code:`function solve(text) {
    const parts = [];
    for (const ch of text) {
        if (ch === '.') continue;
        parts.push(ch === 'x' ? 'xx' : ch);
    }
    return parts.join('');
}`,pythonCode:`def solve(text):
    parts = []
    for ch in text:
        if ch == '.':
            continue
        parts.append('xx' if ch == 'x' else ch)
    return ''.join(parts)`,englishPseudocode:{javascript:`FUNCTION rebuild a printed message
    Begin with an empty list of output pieces
    For each input symbol in order:
        If it is a period, skip it
        Otherwise add two copies of x or one copy of an ordinary letter
    Join the pieces and return the printed message`,python:`FUNCTION rebuild a printed message
    Begin with an empty list of output pieces
    For each input symbol in order:
        If it is a period, skip it
        Otherwise add two copies of x or one copy of an ordinary letter
    Join the pieces and return the printed message`},walkthrough:`1. For 'x.a', x adds 'xx'.
2. The period contributes nothing.
3. The final a adds 'a'.
4. Joining the pieces gives 'xxa'.`,pythonWalkthrough:`1. For 'x.a', x adds 'xx'.
2. The period contributes nothing.
3. The final a adds 'a'.
4. Joining the pieces gives 'xxa'.`,explanation:"Appending pieces keeps output order independent of the lengths of earlier replacements.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of input symbols; each writes at most two letters"},example:`text = "x.a"
Output = "xxa"`}],n=[{args:["x.a"],want:"xxa"},{args:["..."],want:""},{args:["xa.x"],want:"xxaxx"}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
