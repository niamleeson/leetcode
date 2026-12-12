const a=3732,e="2026-12-12",t={kind:"different-approach",summary:"The catalog sorts the original numbers and tests three products formed from the ends of the sorted array. The daily solutions find the best pair of magnitudes in one pass.",details:["After sorting, the catalog tries the two smallest numbers with a positive replacement, the two largest with a positive replacement, and the smallest and largest with a negative replacement. Sorting takes O(N log N) time.","The daily scan folds those sign cases into absolute values. Two running maxima find the same bound in O(N) time and O(1) extra space."]},n=[{title:"Keep the two largest absolute values",code:`var maxProduct = function(nums) {
    let largest = 0;
    let secondLargest = 0;

    for (const value of nums) {
        const magnitude = Math.abs(value);
        if (magnitude >= largest) {
            secondLargest = largest;
            largest = magnitude;
        } else if (magnitude > secondLargest) {
            secondLargest = magnitude;
        }
    }

    return largest * secondLargest * 100_000;
};`,pythonCode:`class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        largest = 0
        second_largest = 0

        for value in nums:
            magnitude = abs(value)
            if magnitude >= largest:
                second_largest = largest
                largest = magnitude
            elif magnitude > second_largest:
                second_largest = magnitude

        return largest * second_largest * 100_000`,intuition:"Choose two numbers to keep. If their product is positive, a third number of 100,000 makes it as large as possible. If their product is negative, choose −100,000 to turn it positive. In both cases, the winning pair is the one whose absolute values multiply to the largest amount.",approach:"Scan the array and track the largest and second-largest magnitudes. When a magnitude ties or exceeds the largest, move the previous leader into second place before saving the new one. Otherwise, update second place if the magnitude belongs there. Multiply the two saved magnitudes by 100,000.",hints:["After choosing two indices to keep, how would you choose the sign of the replacement if those two numbers have opposite signs?","Once you can choose the sign, which two original values give you the largest possible magnitude?","For the numbers −8 and 8, what should you record when the second magnitude ties the first?"],englishPseudocode:{javascript:`FUNCTION find the maximum product after one replacement
    Start the largest and second-largest magnitudes at zero

    For each number in the array
        Take its absolute value
        If this magnitude is at least the largest
            Move the old largest into second place
            Save the current magnitude as the largest
        Otherwise, if this magnitude is greater than the second-largest
            Save the current magnitude in second place

    Return the largest magnitude times the second-largest magnitude times one hundred thousand`,python:`CLASS Solution
    FUNCTION find the maximum product after one replacement
        Start the largest and second-largest magnitudes at zero

        For each number in the array
            Take its absolute value
            If this magnitude is at least the largest
                Move the old largest into second place
                Save the current magnitude as the largest
            Otherwise, if this magnitude is greater than the second-largest
                Save the current magnitude in second place

        Return the largest magnitude times the second-largest magnitude times one hundred thousand`},explanation:`Every triple after a replacement contains at least two values from the original array. The magnitude of their product is at most the product of the two largest original magnitudes. The third value has magnitude at most 100,000, whether it was replaced or kept. That gives an upper bound for every possible triple.

To reach that bound, keep the two indices that supply the largest magnitudes. The array has at least three positions, so choose any other index for the required replacement. Give it 100,000 if the kept pair’s product is positive and −100,000 if it is negative. If one of the two largest magnitudes is zero, every triple contains a zero even after one replacement, so the maximum is zero.`,timeComplexity:"O(N)",spaceComplexity:"O(1) auxiliary space",variables:{N:"number of elements in the input array"},timeComplexityBreakdown:{variables:"N is the length of nums.",phases:[{label:"Visit each of the N elements and compare its magnitude with the two saved magnitudes",cost:"O(N)"},{label:"Multiply the two saved magnitudes and the replacement bound",cost:"O(1)"}],simplifications:["O(N) + O(1) = O(N)."],note:"The scan stores two running magnitudes and the current value’s magnitude. It reads the input in its original order."},example:`nums = [-8, 2, 8, -3]
Output = 6400000`,notes:["The largest possible answer is 100,000³ = 1,000,000,000,000,000. This is below JavaScript’s largest safe integer (2⁵³ − 1), so Number represents each intermediate product and the final integer exactly. Python integers also represent the full result exactly."],walkthrough:`Use [-8, 2, 8, -3]. Track (largest magnitude, second-largest magnitude), starting at (0, 0).

1. Index 0 holds −8. Its magnitude is 8, so move the previous largest 0 into second place. The pair becomes (8, 0).
2. Index 1 holds 2. It fits between 8 and 0, giving (8, 2).
3. Index 2 holds 8. Its magnitude ties the largest. Move the first 8 into second place and record the new 8 in first place. Both count because they came from different indices. The pair becomes (8, 8).
4. Index 3 holds −3. Its magnitude 3 is smaller than either 8, so the pair stays (8, 8).
5. Return 8 × 8 × 100,000 = 6,400,000. To realize this result, keep −8 and 8 at indices 0 and 2. Their product is −64, so replace the 2 at index 1 with −100,000. The chosen triple now has product 6,400,000.

If the input is [0, 6, 0], the two largest magnitudes are 6 and 0. Replacing either zero still leaves the other in the only triple. Return 0.`,pythonWalkthrough:`Use [-8, 2, 8, -3]. Track (largest magnitude, second-largest magnitude), starting at (0, 0).

1. Index 0 holds −8. Its magnitude is 8, so move the previous largest 0 into second place. The pair becomes (8, 0).
2. Index 1 holds 2. It fits between 8 and 0, giving (8, 2).
3. Index 2 holds 8. Its magnitude ties the largest. Move the first 8 into second place and record the new 8 in first place. Both count because they came from different indices. The pair becomes (8, 8).
4. Index 3 holds −3. Its magnitude 3 is smaller than either 8, so the pair stays (8, 8).
5. Return 8 × 8 × 100,000 = 6,400,000. To realize this result, keep −8 and 8 at indices 0 and 2. Their product is −64, so replace the 2 at index 1 with −100,000. The chosen triple now has product 6,400,000.

If the input is [0, 6, 0], the two largest magnitudes are 6 and 0. Replacing either zero still leaves the other in the only triple. Return 0.`}],s={id:3732,date:e,comparison:t,solutions:n};export{t as comparison,e as date,s as default,a as id,n as solutions};
