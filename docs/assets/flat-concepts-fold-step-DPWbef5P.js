const e=`A callback receives a running total and the current value. If rule is "add", add the value. If rule is "larger", keep the larger of the two. Return the new accumulator.

**Examples**

\`\`\`text
total = 5
value = 2
rule = "larger"
Output = 5
\`\`\`

\`\`\`text
total = 5
value = 2
rule = "add"
Output = 7
\`\`\``,a=[{title:"Update one value carried between callback calls",intuition:"A reduction callback answers what the next accumulator should be after just one item.",hints:["Does choosing the larger value need to remember the earlier items individually?"],approach:"Select the update function and apply it once.",code:`function solve(total, value, rule) {
    const update = rule === "add" ? (a, b) => a + b : (a, b) => Math.max(a, b);
    return update(total, value);
}`,pythonCode:`def solve(total, value, rule):
    update = (lambda a, b: a + b) if rule == "add" else max
    return update(total, value)`,walkthrough:`With total 5, value 2 and rule larger, compare 5 and 2.
The previous 5 is still greater. Return 5.`,pythonWalkthrough:`With total 5, value 2 and rule larger, compare 5 and 2.
The previous 5 is still greater. Return 5.`,explanation:"An update can keep its old value; the accumulator does not have to grow on every call.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION update one value carried between callback calls
    Choose the callback that implements the requested update
    Call it with the previous accumulator and the new value
    Return its new accumulator`,python:`FUNCTION update one value carried between callback calls
    Choose the callback that implements the requested update
    Call it with the previous accumulator and the new value
    Return its new accumulator`},example:`total = 5
value = 2
rule = "larger"
Output = 5`}],t=[{args:[5,2,"larger"],want:5},{args:[5,2,"add"],want:7},{args:[-5,-2,"larger"],want:-2}],l={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,l as default,e as descriptionMarkdown,a as solutions};
