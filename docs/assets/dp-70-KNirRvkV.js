const n="Group those sequences by the number of coins of each type. There are two groups.\n\n**Examples**\n\n```text\npayments = [[1, 1, 1], [1, 2], [2, 1]]\nOutput = [[[1, 1, 1]], [[1, 2], [2, 1]]]\n```\n\n```text\npayments = [[2], [1], [2]]\nOutput = [[[2], [2]], [[1]]]\n```",e=[{title:"Group identical purchases",intuition:"The input uses only 1 and 2. Two sequences buy the same multiset exactly when their counts of ones and twos agree. Return the groups in first-seen order.",approach:"Count ones and twos in each payment and group matching count pairs.",hints:["What information is identical in [1, 2] and [2, 1]?"],code:`function solve(payments) {
    const groups = {};
    for (const payment of payments) {
        let ones = 0;
        let twos = 0;
        for (const coin of payment) {
            if (coin === 1) {
                ones += 1;
            } else {
                twos += 1;
            }
        }
        const key = \`\${ones},\${twos}\`;
        if (!Object.hasOwn(groups, key)) {
            groups[key] = [];
        }
        groups[key].push(payment);
    }
    return Object.values(groups);
}`,pythonCode:`def solve(payments):
    groups = {}
    for payment in payments:
        ones = 0
        twos = 0
        for coin in payment:
            if coin == 1:
                ones += 1
            else:
                twos += 1
        key = f"{ones},{twos}"
        if key not in groups:
            groups[key] = []
        groups[key].append(payment)
    return list(groups.values())`,englishPseudocode:{javascript:`FUNCTION group identical purchases
    Start with no groups
    For each payment sequence:
        Count how many ones and twos it contains
        Find or create the group with those two counts
        Add the original sequence to its group
    Return the groups in first-seen order`,python:`FUNCTION group identical purchases
    Start with no groups
    For each payment sequence:
        Count how many ones and twos it contains
        Find or create the group with those two counts
        Add the original sequence to its group
    Return the groups in first-seen order`},walkthrough:`[1, 1, 1] has three ones and zero twos, starting its own group.
[1, 2] has one of each and starts another group.
[2, 1] has the same counts and joins the second group.
Return [[[1, 1, 1]], [[1, 2], [2, 1]]].`,pythonWalkthrough:`[1, 1, 1] has three ones and zero twos, starting its own group.
[1, 2] has one of each and starts another group.
[2, 1] has the same counts and joins the second group.
Return [[[1, 1, 1]], [[1, 2], [2, 1]]].`,explanation:"Coin order is discarded by the key while original sequences remain available inside their groups.",timeComplexity:"O(P + L)",spaceComplexity:"O(P + 1)",variables:{P:"Number of payment sequences.",L:"Total coins in the input sequences. The output groups hold references to the original sequences."},example:`payments = [[1, 1, 1], [1, 2], [2, 1]]
Output = [[[1, 1, 1]], [[1, 2], [2, 1]]]`}],t=[{args:[[[1,1,1],[1,2],[2,1]]],want:[[[1,1,1]],[[1,2],[2,1]]]},{args:[[[2],[1],[2]]],want:[[[2],[2]],[[1]]]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
