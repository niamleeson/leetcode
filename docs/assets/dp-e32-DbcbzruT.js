const t=`Advance the target one candy at a time and reuse the moving sum to fill a row for the child.

**Examples**

\`\`\`text
previous = [1, 2, 3, 4]
limit = 1
Output = [1, 3, 5, 7]
\`\`\`

\`\`\`text
previous = [1, 3]
limit = 0
Output = [1, 3]
\`\`\``,e=[{title:"Fill all candy totals",intuition:"Each new target needs the same interval of previous counts shifted by one place. Keeping its sum avoids summing the interval again.",approach:"Maintain the sum of all previous totals still inside the child’s allowance as the target grows.",hints:["When does an entry first fall outside the allowed share?"],code:`function solve(previous, limit) {
    let result = [];
    let total = 0;
    for (let amount = 0; amount < previous.length; amount++) {
        total += previous[amount];
        let outgoing = (amount - limit) - 1;
        if (outgoing >= 0) {
            total -= previous[outgoing];
        }
        result.push(total);
    }
    return result;
}`,pythonCode:`def solve(previous, limit):
    result = []
    total = 0
    for amount in range(len(previous)):
        total += previous[amount]
        outgoing = amount - limit - 1
        if outgoing >= 0:
            total -= previous[outgoing]
        result.append(total)
    return result`,englishPseudocode:{javascript:`FUNCTION fill one bounded-candy row
    Begin with an empty window
    For each target from zero upward:
        Add the count for the incoming amount
        If an amount lies beyond the child’s allowance, subtract its count
        Save the window sum for this target
    Return the row`,python:`FUNCTION fill one bounded-candy row
    Begin with an empty window
    For each target from zero upward:
        Add the count for the incoming amount
        If an amount lies beyond the child’s allowance, subtract its count
        Save the window sum for this target
    Return the row`},walkthrough:`Previous [1,2,3,4], limit 1.
Target 0: 1.
Target 1: 1 + 2 = 3.
Target 2: add 3, remove 1, get 5.
Target 3: add 4, remove 2, get 7.
Return [1,3,5,7].`,pythonWalkthrough:`Previous [1,2,3,4], limit 1.
Target 0: 1.
Target 1: 1 + 2 = 3.
Target 2: add 3, remove 1, get 5.
Target 3: add 4, remove 2, get 7.
Return [1,3,5,7].`,explanation:"The window includes all possible previous totals from the target less the limit through the target itself.",timeComplexity:"O(T)",spaceComplexity:"O(T)",variables:{T:"Number of entries in the previous row."},example:`previous = [1, 2, 3, 4]
limit = 1
Output = [1, 3, 5, 7]`}],n=[{args:[[1,2,3,4],1],want:[1,3,5,7]},{args:[[1,3],0],want:[1,3]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
