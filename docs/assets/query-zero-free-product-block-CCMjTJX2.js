const e="A stream stores cumulative products only since the most recent zero. The table starts with a 1 sentinel, then contains the product through each subsequent positive value. Write `solve(prefix, k)` to return the product of the last k stream values. The complete stream has at least k values and k is positive. All products fit a signed 32-bit integer.\n\n**Examples**\n\n```text\nprefix = [1,3,12,60]\nk = 2\nOutput = 20\n```\n\n```text\nprefix = [1,5,15]\nk = 3\nOutput = 0\n```",t={question:"Exactly how many zero-free values are represented by a table of length m? What is the product when k exceeds that count?",answer:"The sentinel represents no input value, leaving m − 1 values after the last zero. A longer valid query necessarily contains that zero."},r=[{title:"Read a suffix product across a reset",intuition:"Within a zero-free block, division cancels the product of the earlier values. The sentinel lets the query include the whole block.",approach:"If k reaches farther than the block return 0. Otherwise divide the last cumulative product by the cumulative product just before the requested k values.",hints:["For [1, 3, 12, 60], which entry represents the prefix before the last two inputs?","Why does a query for all three zero-free values divide by 1?"],explanation:"The stored factors are positive, so exact division always recovers the requested suffix. Crossing a reset includes a factor of zero.",code:`function solve(prefix, k) {
    const count = prefix.length - 1;
    if (k > count) return 0;
    return prefix[count] / prefix[count - k];
}`,pythonCode:`def solve(prefix, k):
    count = len(prefix) - 1
    if k > count:
        return 0
    return prefix[count] // prefix[count - k]`,englishPseudocode:{javascript:`FUNCTION read a suffix product across a reset
    Count stored values, excluding the sentinel
    Return zero if the query reaches beyond those values
    Divide the final product by the product just before the requested suffix`,python:`FUNCTION read a suffix product across a reset
    Count stored values, excluding the sentinel
    Return zero if the query reaches beyond those values
    Divide the final product by the product just before the requested suffix`},walkthrough:`1. In [1, 3, 12, 60], the rightmost two factors came after the product 3.
2. Divide 60 by 3 to obtain 20. With k = 3 the divisor would be the sentinel instead.`,pythonWalkthrough:`1. In [1, 3, 12, 60], the rightmost two factors came after the product 3.
2. Divide 60 by 3 to obtain 20. With k = 3 the divisor would be the sentinel instead.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prefix = [1,3,12,60]
k = 2
Output = 20`}],n=[{args:[[1,3,12,60],2],want:20},{args:[[1,5,15],3],want:0},{args:[[1,5,15],2],want:15},{args:[[1],1],want:0}],s={descriptionMarkdown:e,designCheck:t,solutions:r,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as designCheck,r as solutions};
