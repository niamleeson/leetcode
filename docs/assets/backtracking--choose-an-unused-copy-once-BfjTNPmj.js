const e=`Values are sorted and some positions are used. List the distinct values a permutation can use in its next slot, in ascending order.

**Examples**

\`\`\`text
values = [1, 1, 2]
used = [false, false, false]
Output = [1, 2]
\`\`\`

\`\`\`text
values = [1, 1, 2]
used = [true, false, true]
Output = [1]
\`\`\``,n=[{title:"Choose an unused copy once",intuition:"Unused equal copies all create the same next value. One representative is enough at the current position.",approach:"Inspect only unused indices and suppress a value if this scan already emitted it.",hints:["Removing a duplicate next choice is different from removing that value from all later slots."],code:`function solve(values, used) {
    const choices = [];
    for (let i = 0; i < values.length; i++) {
        if (used[i]) continue;
        if (choices.length && choices[choices.length - 1] === values[i]) continue;
        choices.push(values[i]);
    }
    return choices;
}`,pythonCode:`def solve(values, used):
    choices = []
    for i, value in enumerate(values):
        if used[i]:
            continue
        if choices and choices[-1] == value:
            continue
        choices.append(value)
    return choices`,englishPseudocode:{javascript:`FUNCTION choose an unused copy once
    Visit the sorted positions
        Skip a used position
        Skip a value already offered in this slot
        Otherwise add it to the next choices
    Return the distinct choices`,python:`FUNCTION choose an unused copy once
    Visit the sorted positions
        Skip a used position
        Skip a value already offered in this slot
        Otherwise add it to the next choices
    Return the distinct choices`},walkthrough:`Values [1,1,2], no used positions.
Offer 1 from the first position, skip the equal sibling, and offer 2.
Return [1,2].`,pythonWalkthrough:`Values [1,1,2], no used positions.
Offer 1 from the first position, skip the equal sibling, and offer 2.
Return [1,2].`,explanation:"A second copy is still eligible in the next slot when the first has already been used in the prefix.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of values"},example:`values = [1, 1, 2]
used = [false, false, false]
Output = [1, 2]`}],s=[{args:[[1,1,2],[!1,!1,!1]],want:[1,2]},{args:[[1,1,2],[!0,!1,!0]],want:[1]}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
