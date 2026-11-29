const e="A sequential schedule records whether a shared room is occupied. Given that flag and one request to enter, return whether a new worker is admitted. Only one worker fits.\n\n**Examples**\n\n```text\noccupied = true\nOutput = false\n```\n\n```text\noccupied = false\nOutput = true\n```",o=[{title:"Can a worker enter a shared room?",intuition:"Exclusive access allows one occupant at a time.",approach:"Return whether the room is free.",hints:["When must a request wait?"],code:`function solve(occupied) {
    return !occupied;
}`,pythonCode:`def solve(occupied):
    return not occupied`,englishPseudocode:{javascript:`FUNCTION Can a worker enter a shared room? with occupied
    Return whether the room is free.`,python:`FUNCTION Can a worker enter a shared room? with occupied
    Return whether the room is free.`},walkthrough:`1. The room is occupied.
2. A second worker cannot enter, so return false.`,pythonWalkthrough:`1. The room is occupied.
2. A second worker cannot enter, so return false.`,explanation:"This models the admission decision for a mutex. A real lock takes ownership atomically.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`occupied = true
Output = false`}],t=[{args:[!0],want:!1},{args:[!1],want:!0}],n={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
