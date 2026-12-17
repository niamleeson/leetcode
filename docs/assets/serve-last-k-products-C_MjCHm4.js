const e='Implement `ProductOfNumbers` with `add(num)` and `getProduct(k)`. Additions are nonnegative. A query asks for the product of the last k inserted numbers, with 1 ≤ k ≤ stream size. Products of contiguous inputs fit a signed 32-bit integer. For the practice cases, `solve(operations)` creates one instance, executes the supplied [method, argument] pairs in order and returns only the query results.\n\n**Examples**\n\n```text\noperations = [["add",4],["add",0],["add",3],["add",5],["getProduct",2],["getProduct",3],["getProduct",1]]\nOutput = [15,0,5]\n```\n\n```text\noperations = [["add",0],["getProduct",1],["add",2],["getProduct",1]]\nOutput = [0,2]\n```',t={question:"Which updates can make old prefix products unusable for division? How should a new block begin?",answer:"A zero invalidates division across it. Reset to [1] and let the length of the new block decide whether a query crosses that zero."},r=[{title:"Maintain the product stream",intuition:"After a zero, every query reaching into the old prefix has product zero. Only cumulative products in the current positive block need to be kept.",approach:"Start a table with 1. For a positive addition, append the previous total times the new number. Reset on zero. For a query inside the current block, divide two stored products. Return zero for a longer query.",hints:["Would resetting to an empty table support a query that asks for the entire next block?","Do two successive queries change the stream?"],explanation:"Each stored value is the product from just after the most recent zero up to that position. Adding preserves this invariant. Both cases of getProduct follow directly from whether the query includes the zero.",code:`class ProductOfNumbers {
    constructor() { this.prefix = [1]; }

    add(num) {
        if (num === 0) this.prefix = [1];
        else this.prefix.push(this.prefix[this.prefix.length - 1] * num);
    }

    getProduct(k) {
        const n = this.prefix.length - 1;
        return k > n ? 0 : this.prefix[n] / this.prefix[n - k];
    }
}

function solve(operations) {
    const stream = new ProductOfNumbers();
    const answers = [];
    for (const [method, value] of operations) {
        if (method === "add") stream.add(value);
        else answers.push(stream.getProduct(value));
    }
    return answers;
}`,pythonCode:`class ProductOfNumbers:
    def __init__(self):
        self.prefix = [1]

    def add(self, num):
        if num == 0:
            self.prefix = [1]
        else:
            self.prefix.append(self.prefix[-1] * num)

    def getProduct(self, k):
        n = len(self.prefix) - 1
        if k > n:
            return 0
        return self.prefix[n] // self.prefix[n - k]


def solve(operations):
    stream = ProductOfNumbers()
    answers = []
    for method, value in operations:
        if method == "add":
            stream.add(value)
        else:
            answers.append(stream.getProduct(value))
    return answers`,englishPseudocode:{javascript:`FUNCTION maintain the product stream
    Create the stream with a sentinel product of one
    For an addition, reset on zero or append the extended product
    For a query, return zero if it crosses a reset or divide the two prefix products
    Collect each query result in order`,python:`FUNCTION maintain the product stream
    Create the stream with a sentinel product of one
    For an addition, reset on zero or append the extended product
    For a query, return zero if it crosses a reset or divide the two prefix products
    Collect each query result in order`},walkthrough:`1. Add 4, then 0. The reset leaves [1]. Add 3 and 5 to obtain [1, 3, 15].
2. A query for 2 returns 15 ÷ 1 = 15. A query for 3 crosses the zero and gives 0. A query for 1 returns 15 ÷ 3 = 5. Return [15, 0, 5].`,pythonWalkthrough:`1. Add 4, then 0. The reset leaves [1]. Add 3 and 5 to obtain [1, 3, 15].
2. A query for 2 returns 15 ÷ 1 = 15. A query for 3 crosses the zero and gives 0. A query for 1 returns 15 ÷ 3 = 5. Return [15, 0, 5].`,timeComplexity:"O(m) for m operations, O(1) per query and amortized O(1) per add",spaceComplexity:"O(b + q)",variables:{m:"number of operations",b:"largest zero-free block stored",q:"number of returned query results"},example:`operations = [["add",4],["add",0],["add",3],["add",5],["getProduct",2],["getProduct",3],["getProduct",1]]
Output = [15,0,5]`}],n=[{args:[[["add",4],["add",0],["add",3],["add",5],["getProduct",2],["getProduct",3],["getProduct",1]]],want:[15,0,5]},{args:[[["add",0],["getProduct",1],["add",2],["getProduct",1]]],want:[0,2]},{args:[[["add",2],["add",3],["getProduct",2],["getProduct",2]]],want:[6,6]},{args:[[["add",1]]],want:[]}],o={descriptionMarkdown:e,designCheck:t,solutions:r,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as designCheck,r as solutions};
