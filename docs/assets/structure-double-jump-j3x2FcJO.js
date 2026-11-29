const e="Jump gives the ancestor exactly k steps above every node for the same positive k, or -1 if it does not exist. Build the table of ancestors exactly twice as far away.\n\n**Examples**\n\n```text\njump = [-1, 0, 1, 2]\nOutput = [-1, -1, 0, 1]\n```\n\n```text\njump = [-1, -1, 0, 1]\nOutput = [-1, -1, -1, -1]\n```",t=[{title:"Double a table of ancestor jumps",intuition:"Two consecutive jumps of equal length lead twice as far upward.",hints:["Which entry tells you where the second jump should start?"],approach:"For each node, take its saved jump and, if it exists, look up a second jump from there.",explanation:"Repeating this construction builds the power-of-two levels used in binary lifting.",code:`function solve(jump) {
    return jump.map(mid => mid === -1 ? -1 : jump[mid]);
}`,pythonCode:`def solve(jump):
    return [-1 if mid == -1 else jump[mid] for mid in jump]`,englishPseudocode:{javascript:`FUNCTION double a table of ancestor jumps
    For every node:
        Read the ancestor reached by its first jump.
        If it is missing, record no ancestor.
        Otherwise record the jump from that intermediate ancestor.
    Return all doubled jumps.`,python:`FUNCTION double a table of ancestor jumps
    For every node:
        Read the ancestor reached by its first jump.
        If it is missing, record no ancestor.
        Otherwise record the jump from that intermediate ancestor.
    Return all doubled jumps.`},walkthrough:`Node 0 has no jump. Record -1.
Node 1 reaches 0, whose jump is missing. Record -1.
Node 2 reaches 1 and then 0. Record 0.
Node 3 reaches 2 and then 1. Return [-1, -1, 0, 1].`,pythonWalkthrough:`Node 0 has no jump. Record -1.
Node 1 reaches 0, whose jump is missing. Record -1.
Node 2 reaches 1 and then 0. Record 0.
Node 3 reaches 2 and then 1. Return [-1, -1, 0, 1].`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of nodes in the table."},example:`jump = [-1, 0, 1, 2]
Output = [-1, -1, 0, 1]`}],n=[{args:[[-1,0,1,2]],want:[-1,-1,0,1]},{args:[[-1,-1,0,1]],want:[-1,-1,-1,-1]},{args:[[]],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
