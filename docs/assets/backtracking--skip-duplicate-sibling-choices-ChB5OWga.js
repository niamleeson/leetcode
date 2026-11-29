const e=`In a sorted list, return the indices allowed as the next choice starting at start. Equal values may be used at deeper levels, but at this level consider the first occurrence only.

**Examples**

\`\`\`text
values = [1, 1, 2]
start = 0
Output = [0, 2]
\`\`\`

\`\`\`text
values = [1, 1, 2]
start = 1
Output = [1, 2]
\`\`\``,t=[{title:"Skip duplicate sibling choices",intuition:"Two equal next values after the same prefix start duplicate branches. At a deeper level the first remaining copy is a legitimate new choice.",approach:"Compare consecutive values only inside the current candidate range and keep the first index of each run.",hints:["At which position does this particular loop begin?"],code:`function solve(values, start) {
    const choices = [];
    for (let i = start; i < values.length; i++) {
        if (i === start || values[i] !== values[i - 1]) choices.push(i);
    }
    return choices;
}`,pythonCode:`def solve(values, start):
    choices = []
    for i in range(start, len(values)):
        if i == start or values[i] != values[i - 1]:
            choices.append(i)
    return choices`,englishPseudocode:{javascript:`FUNCTION skip duplicate sibling choices
    Visit the available positions in order
        Include the first available position
        Later include a position only when its value differs from its predecessor
    Return the permitted sibling choices`,python:`FUNCTION skip duplicate sibling choices
    Visit the available positions in order
        Include the first available position
        Later include a position only when its value differs from its predecessor
    Return the permitted sibling choices`},walkthrough:`Values [1,1,2], start 0.
Include index 0 for 1, skip index 1 with the same 1, include index 2 for 2.
Return [0,2].
Starting deeper at 1 would allow the second 1.`,pythonWalkthrough:`Values [1,1,2], start 0.
Include index 0 for 1, skip index 1 with the same 1, include index 2 for 2.
Return [0,2].
Starting deeper at 1 would allow the second 1.`,explanation:"Comparing i to start keeps duplicate removal local to one recursive level.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of candidates"},example:`values = [1, 1, 2]
start = 0
Output = [0, 2]`}],i=[{args:[[1,1,2],0],want:[0,2]},{args:[[1,1,2],1],want:[1,2]}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
