const e=`A stream keeps a single sample. A new entry receives one designated replacement outcome, zero, in a supplied fair draw. Return the sample after this one arrival.

**Examples**

\`\`\`text
old = "A"
newId = "B"
draw = 0
Output = "B"
\`\`\`

\`\`\`text
old = "A"
newId = "B"
draw = 1
Output = "A"
\`\`\``,n=[{title:"Should the new sample replace the old one?",intuition:"The existing sample only changes on the new entry’s winning outcome.",approach:"Replace the saved entry if the supplied draw is zero. Otherwise keep the old entry.",hints:["On a miss, which entry was already being kept?"],code:`function solve(old, newId, draw) {
    if (draw === 0) return newId;
    return old;
}`,pythonCode:`def solve(old, newId, draw):
    if draw == 0:
        return newId
    return old`,englishPseudocode:{javascript:`FUNCTION should the new sample replace the old one?
    Check whether this arrival won its replacement draw
    If it won, return the incoming entry
    Otherwise return the saved entry`,python:`FUNCTION should the new sample replace the old one?
    Check whether this arrival won its replacement draw
    If it won, return the incoming entry
    Otherwise return the saved entry`},walkthrough:`The saved sample is A and B arrives with draw 0.
That outcome selects the newcomer. Return B.`,pythonWalkthrough:`The saved sample is A and B arrives with draw 0.
That outcome selects the newcomer. Return B.`,explanation:"Only one outcome transfers ownership of the sample to the newcomer.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`old = "A"
newId = "B"
draw = 0
Output = "B"`}],t=[{args:["A","B",0],want:"B"},{args:["A","B",1],want:"A"},{args:[1,2,3],want:1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
