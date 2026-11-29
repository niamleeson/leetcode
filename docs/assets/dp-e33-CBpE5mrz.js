const e=`First compute a tiny distribution exactly. Repeat the row additions modulo 7 and check that each entry agrees with the remainder of the original answer.

The modulus is a positive integer.

**Examples**

\`\`\`text
previous = [1, 4, 5]
limit = 1
modulus = 7
Output = [1, 5, 2]
\`\`\`

\`\`\`text
previous = [8, 1]
limit = 0
modulus = 7
Output = [1, 1]
\`\`\``,n=[{title:"Keep just the remainder",intuition:"Addition and subtraction preserve residues. Normalize after removing an outgoing count so each stored answer stays between zero and the modulus minus one.",approach:"Update the moving sum and normalize its remainder after every step.",hints:["What should happen if removing an outgoing count makes the temporary remainder negative?"],code:`function solve(previous, limit, modulus) {
    let result = [];
    let total = 0;
    for (let amount = 0; amount < previous.length; amount++) {
        total += previous[amount];
        let outgoing = (amount - limit) - 1;
        if (outgoing >= 0) {
            total -= previous[outgoing];
        }
        total = ((total % modulus) + modulus) % modulus;
        result.push(total);
    }
    return result;
}`,pythonCode:`def solve(previous, limit, modulus):
    result = []
    total = 0
    for amount in range(len(previous)):
        total += previous[amount]
        outgoing = amount - limit - 1
        if outgoing >= 0:
            total -= previous[outgoing]
        total = (total % modulus + modulus) % modulus
        result.append(total)
    return result`,englishPseudocode:{javascript:`FUNCTION keep remainders for the candy counts
    Advance the bounded window one target at a time
        Add the incoming count and subtract any expired count
        Reduce the total to a nonnegative remainder and save it
    Return the row of remainders`,python:`FUNCTION keep remainders for the candy counts
    Advance the bounded window one target at a time
        Add the incoming count and subtract any expired count
        Reduce the total to a nonnegative remainder and save it
    Return the row of remainders`},walkthrough:`Previous [1,4,5], limit 1, modulus 7.
Target 0: 1.
Target 1: 5.
Target 2: add 5 and drop 1, leaving 9; its remainder is 2.
Return [1,5,2].`,pythonWalkthrough:`Previous [1,4,5], limit 1, modulus 7.
Target 0: 1.
Target 1: 5.
Target 2: add 5 and drop 1, leaving 9; its remainder is 2.
Return [1,5,2].`,explanation:"Normalization keeps all recorded residues comparable even in a language where the remainder of a negative dividend is negative.",timeComplexity:"O(T)",spaceComplexity:"O(T)",variables:{T:"Number of entries in the previous row."},example:`previous = [1, 4, 5]
limit = 1
modulus = 7
Output = [1, 5, 2]`}],t=[{args:[[1,4,5],1,7],want:[1,5,2]},{args:[[8,1],0,7],want:[1,1]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
