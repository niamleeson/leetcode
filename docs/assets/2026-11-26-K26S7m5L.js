const o=3360,e="2026-11-26",t={kind:"same-approach",summary:"Both solutions play the forced moves in order. They differ in how they remember who wins.",details:["Your JavaScript toggles aliceTurn after each successful removal. The catalog solution counts the successful moves and checks whether the count is odd.","Both stop before removing stones the current player cannot afford. An odd number of completed moves leaves Bob unable to move, so both return true."]},n=[{title:"Simulate the decreasing moves",code:`var canAliceWin = function(n) {
    let stones = 10;
    let aliceTurn = true;

    // Continue while the current player can make a move.
    while (n >= stones) {
        n -= stones;
        stones--;
        aliceTurn = !aliceTurn;
    }

    // The player whose turn it is cannot move and loses.
    return !aliceTurn;
};`,intuition:"Alice must take 10, Bob must take 9, and Alice must take 8 if play gets that far. Everyone has exactly one legal move while the pile is large enough. The first player facing too small a pile loses.",approach:"Start with Alice and a required move of 10. After each legal move, subtract the required stones from the pile, lower the next requirement by one, and switch turns. When the loop stops, Alice wins exactly when it is Bob’s turn.",hints:["How many choices does a player have on a turn with enough stones?","Which three things change after a successful move?","If the loop ends on Alice’s turn, who just lost?"],englishPseudocode:{javascript:`FUNCTION determine whether Alice wins with the starting pile
    Require ten stones for the first move
    Give Alice the first turn

    While the pile has enough stones for the current move
        Take the required stones out of the pile
        Require one fewer stone on the next move
        Pass the turn to the other player

    Return whether Bob is the player who cannot move`,python:`FUNCTION determine whether Alice wins with the starting pile
    Require ten stones for the first move
    Give Alice the first turn

    While the pile has enough stones for the current move
        Take the required stones out of the pile
        Require one fewer stone on the next move
        Pass the turn to the other player

    Return whether Bob is the player who cannot move`},explanation:"At the start of every turn, the pile holds the stones still available. A separate number records how many to take, and a flag records whether Alice is about to play. Equality counts as a legal move. Switching players only after a legal removal leaves the losing player marked when the loop ends.",timeComplexity:"O(1) under the given constraints",timeComplexityBreakdown:{variables:"N is the starting number of stones, from 1 through 50. T is the number of successful moves.",phases:[{label:"Set up the first turn",cost:"O(1)"},{label:"Update the pile, required move and player once per successful turn",cost:"O(T)"},{label:"Check the final failed move and return the winner",cost:"O(1)"}],simplifications:["O(1) + O(T) + O(1) = O(T + 1)","T ≤ 7, so O(T + 1) = O(1)"],note:"The first seven moves use 10 + 9 + 8 + 7 + 6 + 5 + 4 = 49 stones. An eighth move would require 52 stones in total, beyond the maximum of 50."},spaceComplexity:"O(1) auxiliary space",variables:{N:"starting number of stones",T:"number of successful moves"},example:`n = 12 → true
n = 1 → false
n = 19 → false`,walkthrough:`Start with 12 stones. Alice needs 10.

1. Alice can take 10 from 12. Leave 2, lower the next move to 9 and pass the turn to Bob.
2. Bob needs 9 and has only 2. The loop stops on Bob’s turn. Alice wins. Return true.

Start with 1 stone. Alice needs 10 on her first turn. The first check fails, so no stones are removed and the turn stays with Alice. Return false.

Start with 19 stones. Alice needs 10.
1. Alice takes 10. Leave 9, lower the next move to 9 and pass the turn to Bob.
2. Bob has exactly 9 and takes all 9. Leave 0, lower the next move to 8 and pass the turn to Alice.
3. Alice cannot take 8 from 0. Return false.`,pythonCode:`class Solution:
    def canAliceWin(self, n: int) -> bool:
        stones = 10
        alice_turn = True

        # Continue while the current player can make a move.
        while n >= stones:
            n -= stones
            stones -= 1
            alice_turn = not alice_turn

        # The player whose turn it is cannot move and loses.
        return not alice_turn`,pythonWalkthrough:`Start with 12 stones. Alice needs 10.

1. Alice can take 10 from 12. Leave 2, lower the next move to 9 and pass the turn to Bob.
2. Bob needs 9 and has only 2. The loop stops on Bob’s turn. Alice wins. Return True.

Start with 1 stone. Alice needs 10 on her first turn. The first check fails, so no stones are removed and the turn stays with Alice. Return False.

Start with 19 stones. Alice needs 10.
1. Alice takes 10. Leave 9, lower the next move to 9 and pass the turn to Bob.
2. Bob has exactly 9 and takes all 9. Leave 0, lower the next move to 8 and pass the turn to Alice.
3. Alice cannot take 8 from 0. Return False.`}],s={id:3360,date:e,comparison:t,solutions:n};export{t as comparison,e as date,s as default,o as id,n as solutions};
