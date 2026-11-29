const e=`Three distinct integer slots contain stones. A move places the leftmost or rightmost stone at an empty slot strictly between the current endpoints. Return [fewest moves, most moves] to reach three consecutive slots. Inputs may arrive out of order.

**Examples**

\`\`\`text
a = 7
b = 1
c = 4
Output = [2, 4]
\`\`\`

\`\`\`text
a = 5
b = 2
c = 3
Output = [1, 1]
\`\`\``,t=[{args:[7,1,4],want:[2,4]},{args:[5,2,3],want:[1,1]}],n=[{title:"Find the fewest and most three-stone moves",intuition:"An adjacent pair, or a pair with one vacancy, can become a consecutive triple in one move. Moving an endpoint one slot inward whenever possible spends each vacancy separately.",approach:"Sort the three positions and count empty slots in both gaps. If both gaps are empty, no move is needed. If either gap has at most one vacancy, one move finishes. Otherwise two moves suffice by placing both endpoints near the middle stone. For the longest route, count all initially empty slots between endpoints. Return the shortest and longest counts.",hints:["How many vacancies disappear on the slowest possible route?"],code:`function solve(a, b, c) {
    const [left, middle, right] = [a, b, c].sort((x, y) => x - y);
    const first = middle - left - 1;
    const second = right - middle - 1;
    const most = first + second;
    let fewest;
    if (most === 0) fewest = 0;
    else if (Math.min(first, second) <= 1) fewest = 1;
    else fewest = 2;
    return [fewest, most];
}`,pythonCode:`def solve(a, b, c):
    left, middle, right = sorted([a, b, c])
    first = middle - left - 1
    second = right - middle - 1
    most = first + second
    if most == 0:
        fewest = 0
    elif min(first, second) <= 1:
        fewest = 1
    else:
        fewest = 2
    return [fewest, most]`,englishPseudocode:{javascript:`FUNCTION find the fewest and most three-stone moves
    Sort the three positions and count empty slots in both gaps
    If both gaps are empty, no move is needed
    If either gap has at most one vacancy, one move finishes
    Otherwise two moves suffice by placing both endpoints near the middle stone
    For the longest route, count all initially empty slots between endpoints
    Return the shortest and longest counts`,python:`FUNCTION find the fewest and most three-stone moves
    Sort the three positions and count empty slots in both gaps
    If both gaps are empty, no move is needed
    If either gap has at most one vacancy, one move finishes
    Otherwise two moves suffice by placing both endpoints near the middle stone
    For the longest route, count all initially empty slots between endpoints
    Return the shortest and longest counts`},walkthrough:`1. Positions 7, 1, 4 sort to [1,4,7]. Each gap has two empty slots.
2. For the shortest route move 1 to 3, then 7 to 5. The stones occupy 3,4,5.
3. For the longest route move 1 to 2, then 2 to 3, then 7 to 6, then 6 to 5. Each move removes one vacancy.
4. Return [2,4].`,pythonWalkthrough:`1. Positions 7, 1, 4 sort to [1,4,7]. Each gap has two empty slots.
2. For the shortest route move 1 to 3, then 7 to 5. The stones occupy 3,4,5.
3. For the longest route move 1 to 2, then 2 to 3, then 7 to 6, then 6 to 5. Each move removes one vacancy.
4. Return [2,4].`,explanation:"Every move shortens the enclosing span by at least one. As long as a vacancy remains, one endpoint can be moved to shorten the span by exactly one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 7
b = 1
c = 4
Output = [2, 4]`}],o={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
