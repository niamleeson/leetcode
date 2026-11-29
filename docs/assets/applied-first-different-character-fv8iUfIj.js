const e=`Two equal-length lowercase labels differ in exactly one position. Return the alphabetically smaller label. Compare the first position where their letters differ.

**Examples**

\`\`\`text
a = "cat"
b = "cot"
Output = "cat"
\`\`\`

\`\`\`text
a = "z"
b = "a"
Output = "a"
\`\`\``,t=[{title:"Choose between two badge labels",intuition:"The first unequal letter settles alphabetical order before any later position matters.",approach:"Compare matching positions from the beginning. At the first different pair: Return the label with the earlier letter there.",hints:["Earlier positions have priority."],code:`function solve(a, b) {
    for (let i = 0; i < a.length; i++) {
        if (a[i] < b[i]) return a;
        if (a[i] > b[i]) return b;
    }
    return a;
}`,pythonCode:`def solve(a, b):
    for x, y in zip(a, b):
        if x < y:
            return a
        if x > y:
            return b
    return a`,englishPseudocode:{javascript:`FUNCTION Choose between two badge labels with a, b
    Compare matching positions from the beginning.
    At the first different pair:
        Return the label with the earlier letter there.`,python:`FUNCTION Choose between two badge labels with a, b
    Compare matching positions from the beginning.
    At the first different pair:
        Return the label with the earlier letter there.`},walkthrough:`1. The initial c ties.
2. The next letters are a and o. The a comes earlier. Return "cat".`,pythonWalkthrough:`1. The initial c ties.
2. The next letters are a and o. The a comes earlier. Return "cat".`,explanation:"Every earlier letter tied, so the decisive comparison is the first one that differs.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"length of a label"},example:`a = "cat"
b = "cot"
Output = "cat"`}],n=[{args:["cat","cot"],want:"cat"},{args:["z","a"],want:"a"}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
