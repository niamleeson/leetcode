const e=`The most frequent labels each occur freq times. There are tied labels sharing that frequency and each needs gap slots between repeats. Return the cooldown lower bound, counting the prior full blocks and one final copy for each tied label. Inputs are positive for freq and tied and nonnegative for gap.

**Examples**

\`\`\`text
freq = 3
gap = 2
tied = 2
Output = 8
\`\`\`

\`\`\`text
freq = 2
gap = 3
tied = 1
Output = 5
\`\`\``,t=[{title:"Count the final tied jobs",intuition:"Each maximum-frequency label has a final occurrence. They occupy separate slots after the earlier constrained repetitions.",approach:"Count the slots before the earliest final repetition, then add all tied final copies.",hints:["Why is reserving only one final slot insufficient when A and B tie?"],code:`function solve(freq, gap, tied) {
    const beforeLast = (freq - 1) * (gap + 1);
    return beforeLast + tied;
}`,pythonCode:`def solve(freq, gap, tied):
    before_last = (freq - 1) * (gap + 1)
    return before_last + tied`,englishPseudocode:{javascript:`FUNCTION count the final tied jobs
    Reserve full blocks for all but the last repetition
    Count one final slot for each label tied at the maximum frequency
    Return the combined lower bound`,python:`FUNCTION count the final tied jobs
    Reserve full blocks for all but the last repetition
    Count one final slot for each label tied at the maximum frequency
    Return the combined lower bound`},walkthrough:`1. A and B each occur 3 times, with gap 2. Lay out A B _ / A B _ / A B.
2. The first two blocks take 6 slots. Two final labels need 2 more.
3. Return the bound 8.`,pythonWalkthrough:`1. A and B each occur 3 times, with gap 2. Lay out A B _ / A B _ / A B.
2. The first two blocks take 6 slots. Two final labels need 2 more.
3. Return the bound 8.`,explanation:"This bound can be smaller than the total number of tasks when many labels fill or exceed the cooling gaps.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`freq = 3
gap = 2
tied = 2
Output = 8`}],n=[{args:[3,2,2],want:8},{args:[2,3,1],want:5},{args:[1,2,3],want:3}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
