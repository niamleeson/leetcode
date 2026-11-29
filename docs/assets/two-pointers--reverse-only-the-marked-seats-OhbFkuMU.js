const e=`seats is a list of labels and marked is a parallel list of Booleans. Reverse the order of labels in marked seats while every unmarked seat keeps its label. Return the updated seats.

**Examples**

\`\`\`text
seats = ["A", "B", "C", "D", "E"]
marked = [true, false, true, false, true]
Output = ["E", "B", "C", "D", "A"]
\`\`\`

\`\`\`text
seats = ["A", "B"]
marked = [false, true]
Output = ["A", "B"]
\`\`\``,t=[{title:"Reverse only the marked seats",intuition:"Only marked seats take part in the reversal. Ignored seats do not change the relative reversal order of the participating labels.",approach:"Skip unmarked endpoints and swap the remaining marked endpoints in pairs.",hints:["Does an unmarked seat need a swap or just a cursor move?"],code:`function solve(seats, marked) {
    let left = 0;
    let right = seats.length - 1;
    while (left < right) {
        if (!marked[left]) {
            left += 1;
        } else {
            if (!marked[right]) {
                right -= 1;
            } else {
                let saved = seats[left];
                seats[left] = seats[right];
                seats[right] = saved;
                left += 1;
                right -= 1;
            }
        }
    }
    return seats;
}`,pythonCode:`def solve(seats, marked):
    left = 0
    right = len(seats)-1
    while left < right:
        if not marked[left]:
            left += 1
        elif not marked[right]:
            right -= 1
        else:
            saved = seats[left]
            seats[left] = seats[right]
            seats[right] = saved
            left += 1
            right -= 1
    return seats`,englishPseudocode:{javascript:`FUNCTION reverse labels in marked seats
    Start with the two ends of the row
    While the cursors are apart:
        Pass an unmarked seat without moving its label
        If both seats are marked, exchange their labels and advance inward
    Return the seating row`,python:`FUNCTION reverse labels in marked seats
    Start with the two ends of the row
    While the cursors are apart:
        Pass an unmarked seat without moving its label
        If both seats are marked, exchange their labels and advance inward
    Return the seating row`},walkthrough:`1. In [A,B,C,D,E], seats 0,2,4 are marked.
2. Exchange A and E. Skip unmarked seats 1 and 3.
3. The marked center stays C. Return [E,B,C,D,A].`,pythonWalkthrough:`1. In [A,B,C,D,E], seats 0,2,4 are marked.
2. Exchange A and E. Skip unmarked seats 1 and 3.
3. The marked center stays C. Return [E,B,C,D,A].`,explanation:"A full reversal changes every mirrored pair. Here the mirrors are positions within the eligible seats only.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of seats."},example:`seats = ["A", "B", "C", "D", "E"]
marked = [true, false, true, false, true]
Output = ["E", "B", "C", "D", "A"]`}],a=[{args:[["A","B","C","D","E"],[!0,!1,!0,!1,!0]],want:["E","B","C","D","A"]},{args:[["A","B"],[!1,!0]],want:["A","B"]}],s={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,s as default,e as descriptionMarkdown,t as solutions};
