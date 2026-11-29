const t=`Two words are presented in dictionary order. Return [earlier letter, later letter] from the first mismatch, an empty list when neither word implies a constraint, or ["invalid"] if the first is a longer word followed by its prefix.

**Examples**

\`\`\`text
first = "wrt"
second = "wrf"
Output = ["t", "f"]
\`\`\`

\`\`\`text
first = "ab"
second = "a"
Output = ["invalid"]
\`\`\`

\`\`\`text
first = "a"
second = "ab"
Output = []
\`\`\``,e=[{title:"Infer one alphabet constraint",intuition:"Only the first mismatch determines relative word order. With no mismatch, prefix length must already be consistent.",approach:"Scan the shared portion for one mismatch, then check the prefix case if the scan reaches the end.",hints:["Can anything after the first mismatch decide the order of these two words?"],code:`function solve(first, second) {
    for (let i = 0; i < Math.min(first.length, second.length); i++) {
        if (first[i] !== second[i]) return [first[i], second[i]];
    }
    if (first.length > second.length) return ["invalid"];
    return [];
}`,pythonCode:`def solve(first, second):
    for a, b in zip(first, second):
        if a != b:
            return [a, b]
    if len(first) > len(second):
        return ["invalid"]
    return []`,englishPseudocode:{javascript:`FUNCTION infer one alphabet constraint
    Compare letters in matching positions:
        At the first mismatch, return the letter pair in observed order
    If the first word extends the full second word, report invalid input
    Otherwise return no constraint`,python:`FUNCTION infer one alphabet constraint
    Compare letters in matching positions:
        At the first mismatch, return the letter pair in observed order
    If the first word extends the full second word, report invalid input
    Otherwise return no constraint`},walkthrough:`Words "wrt" and "wrf".
The w and r pairs match.
The first mismatch is t versus f, implying t before f.
Return ["t","f"].`,pythonWalkthrough:`Words "wrt" and "wrf".
The w and r pairs match.
The first mismatch is t versus f, implying t before f.
Return ["t","f"].`,explanation:"Combining these edges across neighboring words gives the graph for a topological sort. Include every observed letter, even isolated ones.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"length of the shorter word"},example:`first = "wrt"
second = "wrf"
Output = ["t", "f"]`}],n=[{args:["wrt","wrf"],want:["t","f"]},{args:["ab","a"],want:["invalid"]},{args:["a","ab"],want:[]}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
