const e="Choose a leader and a helper from n people, with a different person in each role. Return the number of ordered teams. Use zero through 100 people.\n\n**Examples**\n\n```text\nn = 3\nOutput = 6\n```\n\n```text\nn = 1\nOutput = 0\n```",o=[{title:"Count ordered choices of two different people",intuition:"Choosing the leader removes exactly one option for the helper. Swapping the roles creates a different team.",hints:["Once the leader is chosen, how many people are still eligible?"],approach:"Multiply the number of leader options by the helper options left after that choice.",code:`function solve(n) {
    return n * (n - 1);
}`,pythonCode:`def solve(n):
    return n * (n - 1)`,walkthrough:`For A, B and C there are two teams AB and AC for leader A, BA and BC for B, and CA and CB for C.
Each has a different assignment of roles. Return 6.`,pythonWalkthrough:`For A, B and C there are two teams AB and AC for leader A, BA and BC for B, and CA and CB for C.
Each has a different assignment of roles. Return 6.`,explanation:"A handshake removes the role distinction, so it later requires removing one of the two orders.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION count ordered choices of two different people
    Choose a leader from the whole group
    Choose the helper from everyone else
    Return the total ordered choices`,python:`FUNCTION count ordered choices of two different people
    Choose a leader from the whole group
    Choose the helper from everyone else
    Return the total ordered choices`},example:`n = 3
Output = 6`}],n=[{args:[3],want:6},{args:[1],want:0},{args:[0],want:0}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
