const e=`Return "lower", "equal", or "higher" to name the group containing this integer relative to the pivot.

**Examples**

\`\`\`text
value = 4
pivot = 4
Output = "equal"
\`\`\`

\`\`\`text
value = 2
pivot = 3
Output = "lower"
\`\`\``,t=[{args:[4,4],want:"equal"},{args:[2,3],want:"lower"}],o=[{title:"Classify one value against a pivot",intuition:"Each value belongs to exactly one of three ordered groups.",approach:"If the value is smaller, choose the lower group. If it is larger, choose the higher group. Otherwise choose the equal group.",hints:["Where does a duplicate of the pivot belong?"],code:`function solve(value, pivot) {
    if ((value < pivot)) {
        return "lower";
    }
    if ((value > pivot)) {
        return "higher";
    }
    return "equal";
}`,pythonCode:`def solve(value, pivot):
    if value < pivot:
        return "lower"
    if value > pivot:
        return "higher"
    return "equal"`,englishPseudocode:{javascript:`FUNCTION classify one value against a pivot
    If the value is smaller, choose the lower group
    If it is larger, choose the higher group
    Otherwise choose the equal group`,python:`FUNCTION classify one value against a pivot
    If the value is smaller, choose the lower group
    If it is larger, choose the higher group
    Otherwise choose the equal group`},walkthrough:`1. Compare 4 with pivot 4. It is neither smaller nor larger.
2. Return equal.`,pythonWalkthrough:`1. Compare 4 with pivot 4. It is neither smaller nor larger.
2. Return equal.`,explanation:"Keeping equality separate makes a whole group of duplicate values occupy consecutive ranks.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 4
pivot = 4
Output = "equal"`}],a={descriptionMarkdown:e,cases:t,solutions:o};export{t as cases,a as default,e as descriptionMarkdown,o as solutions};
