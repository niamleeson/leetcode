const t=`Find two distinct indices whose ticket values add up to fare. Scan possible second positions from left to right. On a tie use the earliest first position. Return an empty list if no pair works.

**Examples**

\`\`\`text
tickets = [3, 3, 5]
fare = 6
Output = [0, 1]
\`\`\`

\`\`\`text
tickets = [2]
fare = 4
Output = []
\`\`\``,e=[{args:[[3,3,5],6],want:[0,1]},{args:[[2],4],want:[]}],i=[{title:"Find both ticket positions for an exact fare",intuition:"An earlier ticket can complete the fare when its value equals the amount still missing.",approach:"Start with no earlier tickets. For each possible second ticket. Return an empty result if no pair fits.",hints:["When can the current ticket enter the lookup table without matching itself?"],code:`function solve(tickets, fare) {
    const first = new Map();
    for (let i = 0; i < tickets.length; i++) {
        const price = tickets[i];
        const missing = fare - price;
        if (first.has(missing)) return [first.get(missing), i];
        if (!first.has(price)) first.set(price, i);
    }
    return [];
}`,pythonCode:`def solve(tickets, fare):
    first = {}
    for i in range(len(tickets)):
        price = tickets[i]
        missing = fare - price
        if missing in first:
            return [first[missing], i]
        if price not in first:
            first[price] = i
    return []`,englishPseudocode:{javascript:`FUNCTION find both ticket positions for an exact fare
    Start with no earlier tickets
    For each possible second ticket:
        Check whether an earlier ticket supplies the missing amount
        If so, return the two positions
        Otherwise record the earliest position for this ticket value
    Return an empty result if no pair fits`,python:`FUNCTION find both ticket positions for an exact fare
    Start with no earlier tickets
    For each possible second ticket:
        Check whether an earlier ticket supplies the missing amount
        If so, return the two positions
        Otherwise record the earliest position for this ticket value
    Return an empty result if no pair fits`},walkthrough:`1. In [3,3,5] the fare is 6. At index 0 the missing 3 has no earlier position. Save 3 at index 0.
2. At index 1 the missing 3 is already at 0. Return [0,1].`,pythonWalkthrough:`1. In [3,3,5] the fare is 6. At index 0 the missing 3 has no earlier position. Save 3 at index 0.
2. At index 1 the missing 3 is already at 0. Return [0,1].`,explanation:"Looking up the partner first guarantees two distinct indices. Saving the earliest occurrence preserves the tie rule.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of tickets; expected constant time per hash lookup"},example:`tickets = [3, 3, 5]
fare = 6
Output = [0, 1]`}],n={descriptionMarkdown:t,cases:e,solutions:i};export{e as cases,n as default,t as descriptionMarkdown,i as solutions};
