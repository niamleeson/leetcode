const e=`Given a list of distinct values and an equally long list of used flags, return the values still eligible for the next slot of a permutation.

**Examples**

\`\`\`text
values = [2, 4, 6]
used = [false, true, false]
Output = [2, 6]
\`\`\`

\`\`\`text
values = [7]
used = [true]
Output = []
\`\`\``,a=[{title:"Choose any unused position",intuition:"Earlier positions remain eligible unless their value has already been placed somewhere in this permutation.",approach:"Scan the flags in the original order and collect unused values.",hints:["Does an index smaller than the last pick have to be excluded?"],code:`function solve(values, used) {
    const available = [];
    for (let i = 0; i < values.length; i++) {
        if (!used[i]) available.push(values[i]);
    }
    return available;
}`,pythonCode:`def solve(values, used):
    available = []
    for i, value in enumerate(values):
        if not used[i]:
            available.append(value)
    return available`,englishPseudocode:{javascript:`FUNCTION choose any unused position
    For each input position:
        If it has not been placed, add its value to the choices
    Return the available values`,python:`FUNCTION choose any unused position
    For each input position:
        If it has not been placed, add its value to the choices
    Return the available values`},walkthrough:`Values [2,4,6], flags [false,true,false].
Slots 0 and 2 remain free.
Return [2,6].`,pythonWalkthrough:`Values [2,4,6], flags [false,true,false].
Slots 0 and 2 remain free.
Return [2,6].`,explanation:"Mark an index only for the duration of the branch that takes it. Undo the mark before trying its sibling.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of values"},example:`values = [2, 4, 6]
used = [false, true, false]
Output = [2, 6]`}],n=[{args:[[2,4,6],[!1,!0,!1]],want:[2,6]},{args:[[7],[!0]],want:[]}],t={descriptionMarkdown:e,solutions:a,cases:n};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
