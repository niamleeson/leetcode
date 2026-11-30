const t="Return the product of the digits of a positive integer minus the sum of those digits.\n\n**Examples**\n\n```text\nn = 234\nOutput = 15\n```\n\n```text\nn = 4421\nOutput = 21\n```",n=[{title:"Use each digit in both totals",intuition:"One loop has already computed the sum, and another has computed the product. They read the same digit in the same order.",hints:["Which value must be subtracted from which?"],approach:"For each rightmost digit, update the sum and product before deleting the digit. Return their signed difference.",code:`var subtractProductAndSum = function(n) {
    let sum = 0;
    let product = 1;
    while (n > 0) {
        const digit = n % 10;
        sum += digit;
        product *= digit;
        n = Math.floor(n / 10);
    }
    return product - sum;
};`,pythonCode:`class Solution:
    def subtractProductAndSum(self, n):
        total = 0
        product = 1
        while n > 0:
            digit = n % 10
            total += digit
            product *= digit
            n //= 10
        return product - total`,englishPseudocode:{javascript:`FUNCTION subtract digit sum from digit product
    Start the sum at zero and the product at one
    While digits remain:
        Read the rightmost digit
        Add it to the sum and multiply it into the product
        Discard the digit just used
    Return the product minus the sum`,python:`FUNCTION subtract digit sum from digit product
    Start the sum at zero and the product at one
    While digits remain:
        Read the rightmost digit
        Add it to the sum and multiply it into the product
        Discard the digit just used
    Return the product minus the sum`},walkthrough:`For 234, begin with sum 0 and product 1.
Read 4: sum 4, product 4; remaining 23.
Read 3: sum 7, product 12; remaining 2.
Read 2: sum 9, product 24; remaining 0. Return 24 − 9 = 15.`,pythonWalkthrough:`For 234, begin with sum 0 and product 1.
Read 4: sum 4, product 4; remaining 23.
Read 3: sum 7, product 12; remaining 2.
Read 2: sum 9, product 24; remaining 0. Return 24 − 9 = 15.`,explanation:"Both accumulators describe precisely the discarded digits. When none remain, subtracting the totals gives the requested result.",timeComplexity:"O(D)",spaceComplexity:"O(1)",variables:{D:"number of decimal digits in n"},example:`n = 234
Output = 15`}],e=[{args:[234],want:15},{args:[4421],want:21},{args:[105],want:-6},{args:[8],want:0}],i="subtractProductAndSum",d={descriptionMarkdown:t,solutions:n,cases:e,entryPoint:i};export{e as cases,d as default,t as descriptionMarkdown,i as entryPoint,n as solutions};
