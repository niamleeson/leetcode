const e="All rooms are busy. The nonempty array ends gives their release times in room-number order. Return the index of the room to book next, choosing the smallest room number on ties.\n\n**Examples**\n\n```text\nends = [9, 7, 7]\nOutput = 1\n```\n\n```text\nends = [2, 2]\nOutput = 0\n```",o=[{title:"Break a tie for the next room",intuition:"Among busy rooms, earliest release comes first and room number breaks ties.",approach:"Begin with the lowest room number. Return the room that wins both comparisons.",hints:["Visiting smaller room numbers first settles ties if equal times never replace the winner."],code:`function solve(ends) {
    let room = 0;
    for (let i = 1; i < ends.length; i++) {
        if (ends[i] < ends[room]) room = i;
    }
    return room;
}`,pythonCode:`def solve(ends):
    room = 0
    for i in range(1, len(ends)):
        if ends[i] < ends[room]:
            room = i
    return room`,englishPseudocode:{javascript:`FUNCTION Break a tie for the next room
    Begin with the lowest room number.
    Visit the other rooms in number order and switch only when one ends strictly earlier.
    Return the room that wins both comparisons.`,python:`FUNCTION Break a tie for the next room
    Begin with the lowest room number.
    Visit the other rooms in number order and switch only when one ends strictly earlier.
    Return the room that wins both comparisons.`},walkthrough:`For ends [9, 7, 7], start with room 0.
Room 1 ends earlier, so keep 1. Room 2 ties its end and has a larger number. Return 1.`,pythonWalkthrough:`For ends [9, 7, 7], start with room 0.
Room 1 ends earlier, so keep 1. Room 2 ties its end and has a larger number. Return 1.`,explanation:"A scheduling heap ordered by release time and then room number selects the same room in the full problem.",timeComplexity:"O(R)",spaceComplexity:"O(1)",variables:{R:"Number of rooms."},example:`ends = [9, 7, 7]
Output = 1`}],n=[{args:[[9,7,7]],want:1},{args:[[2,2]],want:0}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
