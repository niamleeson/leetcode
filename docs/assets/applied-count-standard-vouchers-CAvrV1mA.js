const e="Given a nonnegative bill, return the fewest vouchers needed to pay exactly. Unlimited vouchers are available in values 10, 5 and 1.\n\n**Examples**\n\n```text\nbill = 18\nOutput = 5\n```\n\n```text\nbill = 10\nOutput = 1\n```",t=[{title:"Pay the bill with the fewest vouchers",intuition:"After deciding to use the largest voucher, all its copies can be counted at once. Each smaller voucher pays the remaining amount.",approach:"Begin with zero vouchers. For each voucher size, largest first: Use every copy that fits and add its count. Carry the unpaid remainder to the smaller size. Return the total vouchers.",hints:["Divide to count the affordable copies. Keep the remainder for the next size."],code:`function solve(bill) {
    let count = 0;
    for (const value of [10, 5, 1]) {
        count += Math.floor(bill / value);
        bill %= value;
    }
    return count;
}`,pythonCode:`def solve(bill):
    count = 0
    for value in (10, 5, 1):
        used, bill = divmod(bill, value)
        count += used
    return count`,englishPseudocode:{javascript:`FUNCTION Pay the bill with the fewest vouchers with bill
    Begin with zero vouchers.
    For each voucher size, largest first:
        Use every copy that fits and add its count.
        Carry the unpaid remainder to the smaller size.
    Return the total vouchers.`,python:`FUNCTION Pay the bill with the fewest vouchers with bill
    Begin with zero vouchers.
    For each voucher size, largest first:
        Use every copy that fits and add its count.
        Carry the unpaid remainder to the smaller size.
    Return the total vouchers.`},walkthrough:`1. Pay 10 of 18 with one voucher, leaving 8.
2. Pay 5 with another, leaving 3.
3. Pay 3 with three singles. Return 1 + 1 + 3 = 5.`,pythonWalkthrough:`1. Pay 10 of 18 with one voucher, leaving 8.
2. Pay 5 with another, leaving 3.
3. Pay 3 with three singles. Return 1 + 1 + 3 = 5.`,explanation:"Two fives can be exchanged for one ten, and five singles for one five, so the greedy counts are optimal for these denominations.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`bill = 18
Output = 5`}],n=[{args:[18],want:5},{args:[10],want:1},{args:[0],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
