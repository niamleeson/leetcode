const t=`A partial selection has a supplied bitwise XOR total. Return its new totals when you skip and when you take the next nonnegative integer. Use small integer inputs.

**Examples**

\`\`\`text
total = 3
value = 1
Output = [3, 2]
\`\`\`

\`\`\`text
total = 0
value = 5
Output = [0, 5]
\`\`\``,e=[{title:"Update one subset score",intuition:"The XOR total is a summary of the choices already made. Each branch can carry its own updated number.",approach:"Keep the old total for skipping. Toggle the bits set in the added number for taking.",hints:["Only one branch gains a new member."],code:`function solve(total, value) {
    return [total, total ^ value];
}`,pythonCode:`def solve(total, value):
    return [total, total ^ value]`,englishPseudocode:{javascript:`FUNCTION update one subset score
    For the skip branch keep the old XOR total
    For the take branch combine the old total with the new value using exclusive-or
    Return the two branch totals`,python:`FUNCTION update one subset score
    For the skip branch keep the old XOR total
    For the take branch combine the old total with the new value using exclusive-or
    Return the two branch totals`},walkthrough:`Total 3 has bits 11.
Value 1 has bits 01.
Skip retains 11 (3).
Taking toggles the low bit, leaving 10 (2).
Return [3,2].`,pythonWalkthrough:`Total 3 has bits 11.
Value 1 has bits 01.
Skip retains 11 (3).
Taking toggles the low bit, leaving 10 (2).
Return [3,2].`,explanation:"At a leaf the carried total is already the score of that complete subset.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 3
value = 1
Output = [3, 2]`}],n=[{args:[3,1],want:[3,2]},{args:[0,5],want:[0,5]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
