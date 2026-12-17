const t="Write `solve(nums)` for an integer array of length 2 through 100 with each value between 1 and 10. Return the longest contiguous slice whose product equals its gcd times its lcm. A slice contains all positions between its endpoints.\n\n**Examples**\n\n```text\nnums = [2,3,5,4]\nOutput = 3\n```\n\n```text\nnums = [1,1,2,1,1]\nOutput = 5\n```",e={question:"Once the product is greater than gcd × lcm, can adding another positive x restore equality? What comparison would be unsafe in the opposite direction?",answer:"The product is multiplied by x. The gcd can only stay the same or shrink, and the lcm can increase by at most a factor of x. A strict excess persists. A product below the target can still reach equality."},n=[{title:"Find the longest product-equivalent slice",intuition:"Fix the left endpoint and grow the right endpoint. Updating three summaries costs much less than recomputing them for every overlapping slice.",approach:"Reset product, gcd, and lcm at each new start. Append each later value using the previous lesson's updates. Record the length when equality holds. Stop this start only after a strict excess.",hints:["For a singleton [2], compare 2 with 2 × 2. What happens when you next append 3?","Which summary can only decrease under extension? How quickly can the other summary grow?"],explanation:"Each non-pruned interval is tested with its exact summaries. Once the product exceeds the target, every extension preserves that excess, since the product grows at least as fast as gcd × lcm. With values at most 10, all lcms divide 2520 and the gcd is at most 10. Before a new factor, an unpruned product is at most 25,200. This keeps arithmetic exact in JavaScript as well as Python.",code:`function gcd(a, b) {
    while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
}

function solve(nums) {
    let best = 0;
    for (let start = 0; start < nums.length; start++) {
        let product = 1, common = 0, multiple = 1;
        for (let end = start; end < nums.length; end++) {
            const x = nums[end];
            product *= x;
            common = gcd(common, x);
            multiple = (multiple / gcd(multiple, x)) * x;
            const target = common * multiple;
            if (product > target) break;
            if (product === target) best = Math.max(best, end - start + 1);
        }
    }
    return best;
}`,pythonCode:`from math import gcd

def solve(nums):
    best = 0
    for start in range(len(nums)):
        product, common, multiple = 1, 0, 1
        for end in range(start, len(nums)):
            x = nums[end]
            product *= x
            common = gcd(common, x)
            multiple = multiple // gcd(multiple, x) * x
            target = common * multiple
            if product > target:
                break
            if product == target:
                best = max(best, end - start + 1)
    return best`,englishPseudocode:{javascript:`FUNCTION find the longest product-equivalent slice
    For every left endpoint, reset product, gcd and lcm
        Extend the right endpoint one position at a time
            Update all three summaries for the new slice
            Stop extending if the product exceeds gcd times lcm
            When equality holds, record the length if it is the largest so far
    Return the greatest recorded length`,python:`FUNCTION find the longest product-equivalent slice
    For every left endpoint, reset product, gcd and lcm
        Extend the right endpoint one position at a time
            Update all three summaries for the new slice
            Stop extending if the product exceeds gcd times lcm
            When equality holds, record the length if it is the largest so far
    Return the greatest recorded length`},walkthrough:`1. In [2, 3, 5, 4], start at 2. Its product 2 is smaller than 2 × 2, so continue. At [2, 3] the product is 6, as is 1 × 6.
2. Appending 5 gives product 30 and target 30, raising the best to 3. Appending 4 gives product 120 but gcd × lcm is only 60. Stop this start.
3. The next start can match length 3 with [3, 5, 4]. Later starts have fewer than three values left. Return 3.`,pythonWalkthrough:`1. In [2, 3, 5, 4], start at 2. Its product 2 is smaller than 2 × 2, so continue. At [2, 3] the product is 6, as is 1 × 6.
2. Appending 5 gives product 30 and target 30, raising the best to 3. Appending 4 gives product 120 but gcd × lcm is only 60. Stop this start.
3. The next start can match length 3 with [3, 5, 4]. Later starts have fewer than three values left. Return 3.`,timeComplexity:"O(n²) for the allowed values 1 through 10",spaceComplexity:"O(1)",variables:{n:"number of array entries"},example:`nums = [2,3,5,4]
Output = 3`}],s=[{args:[[2,3,5,4]],want:3},{args:[[1,1,2,1,1]],want:5},{args:[[2,2,2]],want:2},{args:[[8,8]],want:2},{args:[[1,1,1,1]],want:4},{args:[[2,3,5,7]],want:4}],a={descriptionMarkdown:t,designCheck:e,solutions:n,cases:s};export{s as cases,a as default,t as descriptionMarkdown,e as designCheck,n as solutions};
