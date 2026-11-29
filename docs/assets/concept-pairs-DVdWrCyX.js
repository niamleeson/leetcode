const e="In a group of n people, each pair shakes hands once. Return the total number of handshakes. The group has at most 10,000 people.\n\n**Examples**\n\n```text\nn = 4\nOutput = 6\n```\n\n```text\nn = 1\nOutput = 0\n```",n=[{title:"Count handshakes in one group",intuition:"Choosing a first and second person counts each handshake in both orders.",approach:"Count ordered choices of two different people, then halve the total.",hints:["Is Ana shaking hands with Bo a different handshake from Bo shaking hands with Ana?"],code:`function solve(n) {
    return n * (n - 1) / 2;
}`,pythonCode:`def solve(n):
    return n * (n - 1) // 2`,englishPseudocode:{javascript:`FUNCTION count handshakes in one group
    Choose one person, then choose a different partner
    Remove the duplicate count for the reversed order of each pair
    Return the number of distinct pairs`,python:`FUNCTION count handshakes in one group
    Choose one person, then choose a different partner
    Remove the duplicate count for the reversed order of each pair
    Return the number of distinct pairs`},walkthrough:`With 4 people each can choose 3 partners, giving 12 ordered choices.
Each actual handshake appears twice.
Return 6.`,pythonWalkthrough:`With 4 people each can choose 3 partners, giving 12 ordered choices.
Each actual handshake appears twice.
Return 6.`,explanation:"Swapping the two chosen people gives exactly one duplicate for each handshake.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 4
Output = 6`}],o=[{args:[4],want:6},{args:[1],want:0},{args:[0],want:0}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
