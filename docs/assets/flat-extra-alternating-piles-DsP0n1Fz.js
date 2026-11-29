const e=`Two sorted lists contain unique nonempty lowercase English words. Alice has at least one word and opens with her first. Bob then moves. On a turn, discard words from the front of your own remaining pile until you can play one. A legal word is later in dictionary order and starts with the same or immediately following letter as the previous word. Play that first legal word, then change turns. Whoever cannot play loses. Return whether Alice wins.

**Examples**

\`\`\`text
alice = ["ab", "bb"]
bob = ["a", "ba"]
Output = true
\`\`\`

\`\`\`text
alice = ["ab"]
bob = ["ba"]
Output = false
\`\`\`

\`\`\`text
alice = ["a"]
bob = []
Output = true
\`\`\``,t=[{title:"Play two word piles to the end",intuition:"Each player needs a separate cursor. A failed proposal consumes a word but leaves the same player on turn.",hints:["Move a cursor even when its proposal fails. Switch players only after a legal move."],approach:"Save the last played word, both next unread positions, and whose turn it is. Read from the active pile until it succeeds or is exhausted.",explanation:"The two cursors always point to the first unread proposals. A rejected one can be discarded under this game’s rule. Consuming one word per inspection guarantees that play terminates.",code:`function solve(alice, bob) {
    function allowed(last, word) {
        if (word[0] === last[0]) return word > last;
        return word.charCodeAt(0) === last.charCodeAt(0) + 1;
    }
    const piles = [alice, bob];
    const next = [1, 0];
    let last = alice[0];
    let turn = 1;
    while (next[turn] < piles[turn].length) {
        const word = piles[turn][next[turn]];
        next[turn]++;
        if (allowed(last, word)) {
            last = word;
            turn = 1 - turn;
        }
    }
    return turn === 1;
}`,pythonCode:`def solve(alice, bob):
    def allowed(last, word):
        if word[0] == last[0]:
            return word > last
        return ord(word[0]) == ord(last[0]) + 1
    piles = [alice, bob]
    next_word = [1, 0]
    last = alice[0]
    turn = 1
    while next_word[turn] < len(piles[turn]):
        word = piles[turn][next_word[turn]]
        next_word[turn] += 1
        if allowed(last, word):
            last = word
            turn = 1 - turn
    return turn == 1`,englishPseudocode:{javascript:`FUNCTION play two word piles to the end
    To test a proposal:
        For matching initials, require a later word. Otherwise require the next initial.
    Let Alice play her first word. Give Bob the turn.
    Remember the next unread word for each player.
    While the active player still has a word:
        Read and consume that player’s next proposal.
        If the proposal is legal:
            Make it the last played word and change turns.
    Return whether Bob is the player who ran out.`,python:`FUNCTION play two word piles to the end
    To test a proposal:
        For matching initials, require a later word. Otherwise require the next initial.
    Let Alice play her first word. Give Bob the turn.
    Remember the next unread word for each player.
    While the active player still has a word:
        Read and consume that player’s next proposal.
        If the proposal is legal:
            Make it the last played word and change turns.
    Return whether Bob is the player who ran out.`},walkthrough:"Alice opens with ab from [ab, bb]. Bob rejects a then plays ba from [a, ba]. Alice’s cursor is already at bb, a larger b word. She plays it. Bob has no unread words, so Alice wins.",pythonWalkthrough:"Alice opens with ab from [ab, bb]. Bob rejects a then plays ba from [a, ba]. Alice’s cursor is already at bb, a larger b word. She plays it. Bob has no unread words, so Alice wins.",timeComplexity:"O(N × L)",spaceComplexity:"O(1)",variables:{N:"combined number of words in the two piles",L:"maximum length of a word"},example:`alice = ["ab", "bb"]
bob = ["a", "ba"]
Output = true`}],n=[{args:[["ab","bb"],["a","ba"]],want:!0},{args:[["ab"],["ba"]],want:!1},{args:[["a"],[]],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
