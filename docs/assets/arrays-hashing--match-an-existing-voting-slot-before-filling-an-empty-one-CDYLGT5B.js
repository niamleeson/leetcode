const e=`A two-candidate vote tracker stores different integer candidates and their nonnegative balances. One incoming vote either matches an active candidate or fits in an empty slot. Return [first candidate, first balance, second candidate, second balance]. Prefer the first empty slot if both are empty.

**Examples**

\`\`\`text
first = 2
a = 0
second = 7
b = 1
vote = 7
Output = [2, 0, 7, 2]
\`\`\`

\`\`\`text
first = 2
a = 1
second = 7
b = 0
vote = 5
Output = [2, 1, 5, 1]
\`\`\`

\`\`\`text
first = 2
a = 0
second = 7
b = 1
vote = 5
Output = [5, 1, 7, 1]
\`\`\``,n=[{title:"Match an existing voting slot before filling an empty one",intuition:"Two candidate slots are meant to count distinct active choices. Giving an existing active choice a second slot would waste a candidate.",approach:"Try active matches first; use an empty slot only for a genuinely new candidate.",hints:["Ask who already owns this vote before looking for an empty seat."],code:`function solve(first, a, second, b, vote) {
    if (a > 0 && vote === first) {
        a += 1;
    } else {
        if (b > 0 && vote === second) {
            b += 1;
        } else {
            if (a === 0) {
                first = vote;
                a = 1;
            } else {
                second = vote;
                b = 1;
            }
        }
    }
    return [first, a, second, b];
}`,pythonCode:`def solve(first, a, second, b, vote):
    if a > 0 and vote == first:
        a += 1
    elif b > 0 and vote == second:
        b += 1
    elif a == 0:
        first = vote
        a = 1
    else:
        second = vote
        b = 1
    return [first,a,second,b]`,englishPseudocode:{javascript:`FUNCTION place a vote into two candidate slots
    Check each active candidate for a match before assigning an empty slot
    If one matches, increase only that balance
    If neither matches, initialize the first available slot with this vote
    Return both candidate balances and labels`,python:`FUNCTION place a vote into two candidate slots
    Check each active candidate for a match before assigning an empty slot
    If one matches, increase only that balance
    If neither matches, initialize the first available slot with this vote
    Return both candidate balances and labels`},walkthrough:`1. The slots hold 2 with balance 0 and 7 with balance 1. The new vote is 7.
2. It already belongs to the second candidate; the empty first slot is unnecessary.
3. Return [2,0,7,2].`,pythonWalkthrough:`1. The slots hold 2 with balance 0 and 7 with balance 1. The new vote is 7.
2. It already belongs to the second candidate; the empty first slot is unnecessary.
3. Return [2,0,7,2].`,explanation:"The earlier triple-cancellation rule handles the remaining situation: two active slots and a third distinct value.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 2
a = 0
second = 7
b = 1
vote = 7
Output = [2, 0, 7, 2]`}],t=[{args:[2,0,7,1,7],want:[2,0,7,2]},{args:[2,1,7,0,5],want:[2,1,5,1]},{args:[2,0,7,1,5],want:[5,1,7,1]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
