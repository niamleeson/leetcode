const e=`Given a nonempty sorted hand and a positive group size, return whether it contains a consecutive run of that size starting with its smallest card. Repeated cards are allowed.

**Examples**

\`\`\`text
cards = [2, 2, 3, 4]
size = 3
Output = true
\`\`\`

\`\`\`text
cards = [2, 4]
size = 2
Output = false
\`\`\``,n=[{title:"Build the group containing the smallest card",intuition:"The smallest remaining card cannot be the middle of a group.",approach:"Start by looking for the smallest card. Return failure if the hand ends early.",hints:["Consecutive means each next rank is exactly one higher."],code:`function solve(cards, size) {
    let need = cards[0];
    let taken = 0;
    for (const card of cards) {
        if (card !== need) continue;
        taken++;
        need++;
        if (taken === size) return true;
    }
    return false;
}`,pythonCode:`def solve(cards, size):
    need = cards[0]
    taken = 0
    for card in cards:
        if card != need:
            continue
        taken += 1
        need += 1
        if taken == size:
            return True
    return False`,englishPseudocode:{javascript:`FUNCTION Build the group containing the smallest card
    Start by looking for the smallest card.
    For each card in order:
        If it fills the next missing rank, take it and look for the next rank.
        As soon as the group is full, return success.
    Return failure if the hand ends early.`,python:`FUNCTION Build the group containing the smallest card
    Start by looking for the smallest card.
    For each card in order:
        If it fills the next missing rank, take it and look for the next rank.
        As soon as the group is full, return success.
    Return failure if the hand ends early.`},walkthrough:`Hand [2, 2, 3, 4], size 3.
Take the first 2. Skip the duplicate. Take 3, then 4. The group is complete.`,pythonWalkthrough:`Hand [2, 2, 3, 4], size 3.
Take the first 2. Skip the duplicate. Take 3, then 4. The group is complete.`,explanation:"Sorting ensures that if a needed rank is absent, no later choice could complete the smallest card’s group.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of cards."},example:`cards = [2, 2, 3, 4]
size = 3
Output = true`}],t=[{args:[[2,2,3,4],3],want:!0},{args:[[2,4],2],want:!1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
