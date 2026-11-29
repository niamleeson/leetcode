const t=`Starting from initial, run the "add" or "larger" update for every item in values, from left to right. Return the final accumulator. With no values, return initial.

**Examples**

\`\`\`text
values = [2, 7, 4]
initial = 5
rule = "larger"
Output = 7
\`\`\`

\`\`\`text
values = []
initial = 3
rule = "add"
Output = 3
\`\`\``,e=[{title:"Reduce a row using the supplied rule",intuition:"Every callback result becomes the next callback’s first input.",hints:["Where should the first accumulator come from if the row is empty?"],approach:"Repeat the one-item update without restarting the accumulator.",code:`function solve(values, initial, rule) {
    const update = rule === "add" ? (a, b) => a + b : (a, b) => Math.max(a, b);
    let total = initial;
    for (const value of values) total = update(total, value);
    return total;
}`,pythonCode:`def solve(values, initial, rule):
    update = (lambda a, b: a + b) if rule == "add" else max
    total = initial
    for value in values:
        total = update(total, value)
    return total`,walkthrough:`With [2, 7, 4], initial 5 and rule larger, keep 5 after 2.
After 7 the accumulator becomes 7. After 4 it remains 7. Return 7.`,pythonWalkthrough:`With [2, 7, 4], initial 5 and rule larger, keep 5 after 2.
After 7 the accumulator becomes 7. After 4 it remains 7. Return 7.`,explanation:"The initial value matters even for nonempty rows because it participates in the first update.",timeComplexity:"O(N + 1)",spaceComplexity:"O(1)",variables:{N:"number of callback inputs"},englishPseudocode:{javascript:`FUNCTION reduce a row using the supplied rule
    Select the update function and start with the given accumulator
    For each item:
        Pass the current accumulator and item to the callback
        Keep its result for the next call
    Return the final accumulator`,python:`FUNCTION reduce a row using the supplied rule
    Select the update function and start with the given accumulator
    For each item:
        Pass the current accumulator and item to the callback
        Keep its result for the next call
    Return the final accumulator`},example:`values = [2, 7, 4]
initial = 5
rule = "larger"
Output = 7`}],a=[{args:[[2,7,4],5,"larger"],want:7},{args:[[],3,"add"],want:3},{args:[[-2,4],-1,"add"],want:1}],n={descriptionMarkdown:t,solutions:e,cases:a};export{a as cases,n as default,t as descriptionMarkdown,e as solutions};
