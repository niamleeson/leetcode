const e="Every integer badge ID from 0 to 255 appears twice except one ID that appears once. Return the unpaired ID.\n\n**Examples**\n\n```text\nbadges = [5, 3, 5]\nOutput = 3\n```\n\n```text\nbadges = [0]\nOutput = 0\n```",t=[{title:"Find the badge with no partner",intuition:"Toggling the same group of switches twice restores every switch. Paired IDs cancel even when separated.",approach:"Accumulate the exclusive-or of every badge from an initial value of zero.",hints:["What remains if two equal IDs toggle the same switches?"],code:`function solve(badges) {
    let left = 0;
    for (const id of badges) {
        left ^= id;
    }
    return left;
}`,pythonCode:`def solve(badges):
    left = 0
    for id in badges:
        left ^= id
    return left`,englishPseudocode:{javascript:`FUNCTION find the badge with no partner
    Start with every switch off
    For each badge:
        Toggle exactly the switches present in its ID
    Return the switches left by the badge that has no partner`,python:`FUNCTION find the badge with no partner
    Start with every switch off
    For each badge:
        Toggle exactly the switches present in its ID
    Return the switches left by the badge that has no partner`},walkthrough:`For badges 5, 3, 5 start at 0.
The first 5 produces 5. Toggling with 3 produces 6.
The last 5 undoes the first 5, leaving 3. Return 3.`,pythonWalkthrough:`For badges 5, 3, 5 start at 0.
The first 5 produces 5. Toggling with 3 produces 6.
The last 5 undoes the first 5, leaving 3. Return 3.`,explanation:"Exclusive-or can be combined in any order. Pairing equal badges cancels them, leaving the unpaired ID.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of badges"},example:`badges = [5, 3, 5]
Output = 3`}],n=[{args:[[5,3,5]],want:3},{args:[[0]],want:0},{args:[[4,4,7]],want:7}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
