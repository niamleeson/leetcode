const e=`One label appears copies times, with copies positive. Between identical jobs there must be gap full slots. Return the earliest possible total length for this single-label workload, counting its final execution.

**Examples**

\`\`\`text
copies = 3
gap = 2
Output = 7
\`\`\`

\`\`\`text
copies = 1
gap = 4
Output = 1
\`\`\``,t=[{title:"Space repeated copies of one job",intuition:"Only repeated pairs need a gap. After the final copy the schedule can stop immediately.",approach:"Count full blocks formed by a copy and its following wait, then add the final job.",hints:["Is a cooldown needed after the final copy?"],code:`function solve(copies, gap) {
    return (copies - 1) * (gap + 1) + 1;
}`,pythonCode:`def solve(copies, gap):
    return (copies - 1) * (gap + 1) + 1`,englishPseudocode:{javascript:`FUNCTION space repeated copies of one job
    Reserve one full block for each copy before the last
    Each block holds the job and its required waiting slots
    Add the final job and return the total length`,python:`FUNCTION space repeated copies of one job
    Reserve one full block for each copy before the last
    Each block holds the job and its required waiting slots
    Add the final job and return the total length`},walkthrough:`1. Three copies of A and gap 2 give A _ _ A _ _ A.
2. The first two blocks use 3 slots each. The last A uses just 1.
3. Return 7.`,pythonWalkthrough:`1. Three copies of A and gap 2 give A _ _ A _ _ A.
2. The first two blocks use 3 slots each. The last A uses just 1.
3. Return 7.`,explanation:"Other labels can fill empty slots without allowing the next A to start any earlier.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`copies = 3
gap = 2
Output = 7`}],o=[{args:[3,2],want:7},{args:[1,4],want:1},{args:[3,0],want:3}],n={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
