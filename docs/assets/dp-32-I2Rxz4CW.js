const n=`Follow the recorded first coin from 6 down to zero. Return [3, 3].

**Examples**

\`\`\`text
first = [null, 1, 1, 3, 4, 1, 3]
amount = 6
Output = [3, 3]
\`\`\`

\`\`\`text
first = [null, null, 2, null]
amount = 3
Output = null
\`\`\`

\`\`\`text
first = [null]
amount = 0
Output = []
\`\`\``,t=[{title:"Reconstruct a shortest coin list",intuition:"A winning first coin is a pointer to a smaller amount. Following decisions through a valid first-coin table produces the complete payment.",approach:"Read one recorded coin at a time and deduct it until nothing remains.",hints:["After choosing a recorded coin, which smaller answer should you consult?"],code:`function solve(first, amount) {
    const chosen = [];
    while (amount > 0) {
        const coin = first[amount];
        if (coin === null) {
            return null;
        }
        chosen.push(coin);
        amount -= coin;
    }
    return chosen;
}`,pythonCode:`def solve(first, amount):
    chosen = []
    while amount > 0:
        coin = first[amount]
        if coin is None:
            return None
        chosen.append(coin)
        amount -= coin
    return chosen`,englishPseudocode:{javascript:`FUNCTION reconstruct a shortest coin list
    Start with an empty payment
    While money remains:
        Read the first coin recorded for this amount
        If no coin is recorded, return no payment
        Include the coin and reduce the remaining amount
    Return the recovered payment`,python:`FUNCTION reconstruct a shortest coin list
    Start with an empty payment
    While money remains:
        Read the first coin recorded for this amount
        If no coin is recorded, return no payment
        Include the coin and reduce the remaining amount
    Return the recovered payment`},walkthrough:`At amount 6 read coin 3. Keep [3] and continue at 3.
At amount 3 read coin 3. Keep [3, 3] and continue at 0.
No money remains. Return [3, 3].`,pythonWalkthrough:`At amount 6 read coin 3. Keep [3] and continue at 3.
At amount 3 read coin 3. Keep [3, 3] and continue at 0.
No money remains. Return [3, 3].`,explanation:"Each positive denomination decreases the amount, so successful reconstruction reaches zero.",timeComplexity:"O(K + 1)",spaceComplexity:"O(K + 1)",variables:{K:"Number of coins followed, including the returned payment."},example:`first = [null, 1, 1, 3, 4, 1, 3]
amount = 6
Output = [3, 3]`}],e=[{args:[[null,1,1,3,4,1,3],6],want:[3,3]},{args:[[null,null,2,null],3],want:null},{args:[[null],0],want:[]}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
