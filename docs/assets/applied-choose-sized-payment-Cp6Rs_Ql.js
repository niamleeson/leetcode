const e="You must pay an exact positive bill using vouchers worth 1, 5, or 10. Return the largest voucher you can use without exceeding the bill.\n\n**Examples**\n\n```text\nbill = 8\nOutput = 5\n```\n\n```text\nbill = 2\nOutput = 1\n```",t=[{title:"Spend the largest standard voucher that fits",intuition:"The larger vouchers are exact multiples of the smaller ones. Using the largest legal one cannot increase the number needed.",approach:"Check the voucher values from largest to smallest. Return the first value that fits the unpaid bill.",hints:["Try the voucher values from largest to smallest."],code:`function solve(bill) {
    for (const value of [10, 5, 1]) {
        if (value <= bill) return value;
    }
}`,pythonCode:`def solve(bill):
    for value in (10, 5, 1):
        if value <= bill:
            return value`,englishPseudocode:{javascript:`FUNCTION Spend the largest standard voucher that fits with bill
    Check the voucher values from largest to smallest.
    Return the first value that fits the unpaid bill.`,python:`FUNCTION Spend the largest standard voucher that fits with bill
    Check the voucher values from largest to smallest.
    Return the first value that fits the unpaid bill.`},walkthrough:`1. A 10 voucher would exceed 8.
2. A 5 voucher fits and is the largest usable one. Return 5.`,pythonWalkthrough:`1. A 10 voucher would exceed 8.
2. A 5 voucher fits and is the largest usable one. Return 5.`,explanation:"Exchanging one 5-value voucher for five singles preserves the value but increases the voucher count.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`bill = 8
Output = 5`}],l=[{args:[8],want:5},{args:[2],want:1},{args:[20],want:10}],n={descriptionMarkdown:e,solutions:t,cases:l};export{l as cases,n as default,e as descriptionMarkdown,t as solutions};
