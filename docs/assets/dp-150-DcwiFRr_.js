const t=`On a stick of length seven, cut at two and four. Try both first choices and price the remaining cut in its smaller piece. The two totals are twelve and eleven.

Both cuts are distinct and strictly inside the stick. Return [lower cut first, higher cut first] in that order.

**Examples**

\`\`\`text
length = 7
first = 2
second = 4
Output = [12, 11]
\`\`\`

\`\`\`text
length = 10
first = 8
second = 3
Output = [17, 18]
\`\`\``,e=[{title:"Compare two first cuts",intuition:"Cutting at the lower location first leaves the other cut on the right piece. Cutting the higher location first leaves the lower cut on the left piece.",approach:"Order the two positions and compute the remaining piece length for each possible first cut.",hints:["After the first cut, in which of the two pieces does the remaining cut lie?"],code:`function solve(length, first, second) {
    let lo = Math.min(first, second);
    let hi = Math.max(first, second);
    let cutLowFirst = length + (length - lo);
    let cutHighFirst = length + hi;
    return [cutLowFirst, cutHighFirst];
}`,pythonCode:`def solve(length, first, second):
    lo = min(first, second)
    hi = max(first, second)
    cutLowFirst = length + (length - lo)
    cutHighFirst = length + hi
    return [cutLowFirst, cutHighFirst]`,englishPseudocode:{javascript:`FUNCTION price both orders for two distinct interior cuts
    Identify the lower and higher cut positions
    For the lower-first order, pay for the whole stick and then the right piece
    For the higher-first order, pay for the whole stick and then the left piece
    Return both totals with the lower-first order first`,python:`FUNCTION price both orders for two distinct interior cuts
    Identify the lower and higher cut positions
    For the lower-first order, pay for the whole stick and then the right piece
    For the higher-first order, pay for the whole stick and then the left piece
    Return both totals with the lower-first order first`},walkthrough:`1. Both first cuts on the length-seven stick cost 7.
2. Cut at 2 first. The remaining cut at 4 is in the piece from 2 to 7, costing 5 more. Total 12.
3. Cut at 4 first. The remaining cut at 2 is in the piece from 0 to 4, costing 4 more. Total 11.
4. Return [12,11].`,pythonWalkthrough:`1. Both first cuts on the length-seven stick cost 7.
2. Cut at 2 first. The remaining cut at 4 is in the piece from 2 to 7, costing 5 more. Total 12.
3. Cut at 4 first. The remaining cut at 2 is in the piece from 0 to 4, costing 4 more. Total 11.
4. Return [12,11].`,explanation:"Each candidate pays the same price for its first cut. The second price distinguishes the two orders.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`length = 7
first = 2
second = 4
Output = [12, 11]`}],i=[{args:[7,2,4],want:[12,11]},{args:[10,8,3],want:[17,18]}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
