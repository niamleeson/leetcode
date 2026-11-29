const t="Return the sum of the decimal digits of a nonnegative locker number below one million.\n\n**Examples**\n\n```text\nn = 307\nOutput = 10\n```\n\n```text\nn = 0\nOutput = 0\n```",n=[{title:"Add the digits on a locker",intuition:"After removing the units digit, the tens digit becomes the new units digit.",approach:"Read and add the units digit, then remove it. Repeat until the locker number is empty.",hints:["Which smaller number contains exactly the digits you still need?"],code:`function solve(n) {
    let total = 0;
    while (n > 0) {
        total += n % 10;
        n = Math.floor(n / 10);
    }
    return total;
}`,pythonCode:`def solve(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total`,englishPseudocode:{javascript:`FUNCTION add the digits on a locker
    Start a total at zero
    While digits remain:
        Add the rightmost digit to the total
        Remove that digit from the number
    Return the accumulated total`,python:`FUNCTION add the digits on a locker
    Start a total at zero
    While digits remain:
        Add the rightmost digit to the total
        Remove that digit from the number
    Return the accumulated total`},walkthrough:`Start with 307 and total 0.
Take 7, leaving 30. The total is 7.
Take 0, leaving 3. The total stays 7.
Take 3, leaving 0. Return 10.`,pythonWalkthrough:`Start with 307 and total 0.
Take 7, leaving 30. The total is 7.
Take 0, leaving 3. The total stays 7.
Take 3, leaving 0. Return 10.`,explanation:"Every digit appears in the units position once, including any zero between two other digits.",timeComplexity:"O(D)",spaceComplexity:"O(1)",variables:{D:"number of decimal digits"},example:`n = 307
Output = 10`}],e=[{args:[307],want:10},{args:[0],want:0},{args:[909],want:18}],a={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
