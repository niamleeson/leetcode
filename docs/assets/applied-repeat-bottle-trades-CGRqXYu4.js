const e=`Starting with empty bottles, trade rate empties for one drink, keeping its empty bottle. Return how many additional drinks you receive. The rate is at least two.

**Examples**

\`\`\`text
empty = 5
rate = 3
Output = 2
\`\`\`

\`\`\`text
empty = 2
rate = 3
Output = 0
\`\`\``,t=[{title:"Repeat bottle exchanges until none fits",intuition:"After each trade, the new empty count is the input to the same decision.",approach:"Begin with zero additional drinks. While there are enough empties for another exchange: Pay the price, drink the bottle and collect its empty. Record one more drink. Return the number of drinks.",hints:["Keep trading only while the stock can pay the rate."],code:`function solve(empty, rate) {
    let drinks = 0;
    while (empty >= rate) {
        empty = empty - rate + 1;
        drinks++;
    }
    return drinks;
}`,pythonCode:`def solve(empty, rate):
    drinks = 0
    while empty >= rate:
        empty = empty - rate + 1
        drinks += 1
    return drinks`,englishPseudocode:{javascript:`FUNCTION Repeat bottle exchanges until none fits with empty, rate
    Begin with zero additional drinks.
    While there are enough empties for another exchange:
        Pay the price, drink the bottle and collect its empty.
        Record one more drink.
    Return the number of drinks.`,python:`FUNCTION Repeat bottle exchanges until none fits with empty, rate
    Begin with zero additional drinks.
    While there are enough empties for another exchange:
        Pay the price, drink the bottle and collect its empty.
        Record one more drink.
    Return the number of drinks.`},walkthrough:`1. Start with 5 empties. Trade 3 and receive 1 back. Stock is 3; count is 1.
2. Trade again. Stock is 1; count is 2.
3. One empty cannot pay for another drink. Return 2.`,pythonWalkthrough:`1. Start with 5 empties. Trade 3 and receive 1 back. Stock is 3; count is 1.
2. Trade again. Stock is 1; count is 2.
3. One empty cannot pay for another drink. Return 2.`,explanation:"Every successful trade decreases stock, so eventually the trade becomes impossible.",timeComplexity:"O(T)",spaceComplexity:"O(1)",variables:{T:"number of successful exchanges plus one final eligibility check"},example:`empty = 5
rate = 3
Output = 2`}],n=[{args:[5,3],want:2},{args:[2,3],want:0},{args:[4,2],want:3}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
