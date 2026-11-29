const e="A divided by B equals positive ratio r. Return B divided by A.\n\n**Examples**\n\n```text\nr = 4\nOutput = 0.25\n```\n\n```text\nr = 0.5\nOutput = 2\n```",t=[{title:"Read a ratio in reverse",intuition:"Swapping numerator and denominator takes the reciprocal.",approach:"Turn the known directed ratio into the weight of the reverse edge.",hints:["Which value multiplied by r gives one?"],code:`function solve(r) {
    return 1 / r;
}`,pythonCode:`def solve(r):
    return 1 / r`,englishPseudocode:{javascript:`FUNCTION read a ratio in reverse
    Return one divided by the given forward ratio`,python:`FUNCTION read a ratio in reverse
    Return one divided by the given forward ratio`},walkthrough:`A divided by B is 4.
Four A-to-B units correspond to one reverse unit, so B divided by A is 0.25.`,pythonWalkthrough:`A divided by B is 4.
Four A-to-B units correspond to one reverse unit, so B divided by A is 0.25.`,explanation:"Every equation creates two graph edges with reciprocal weights.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`r = 4
Output = 0.25`}],n=[{args:[4],want:.25},{args:[.5],want:2}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
