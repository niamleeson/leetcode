const n=2295,e="2026-12-10",t={kind:"same-approach",summary:"Both approaches map each current value to its index and apply the replacements in their original order.",details:["The catalog’s Python and TypeScript versions keep entries for removed values. A removed value can be looked up again only after a later operation puts it back into the array. That operation overwrites the stale index with the value’s current index.","The daily solutions erase each old entry during replacement. Their tables hold at most N keys, even if a long sequence introduces a fresh value at every operation."]},a=[{title:"Track the current index of each value",code:`var arrayChange = function(nums, operations) {
    const indexByValue = new Map();
    for (let i = 0; i < nums.length; i++) {
        indexByValue.set(nums[i], i);
    }

    for (const [oldValue, newValue] of operations) {
        const index = indexByValue.get(oldValue);
        indexByValue.delete(oldValue);
        nums[index] = newValue;
        indexByValue.set(newValue, index);
    }

    return nums;
};`,pythonCode:`class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        index_by_value = {value: i for i, value in enumerate(nums)}

        for old_value, new_value in operations:
            index = index_by_value.pop(old_value)
            nums[index] = new_value
            index_by_value[new_value] = index

        return nums`,intuition:"If 7 sits at index 0, replacing it with 2 tells you exactly where to find 2 next time. Every replacement changes the value at one index. Keeping an index for each value lets you go straight to its slot when its turn comes.",approach:"Build a table that maps each value in nums to its index. Read the operations in order. For each pair, look up the old value’s index and remove its entry. Write the new value into that same array slot and add the new value to the table. Return the updated array.",hints:["Each value appears once. What single piece of information would let you jump straight to the value an operation asks you to replace?","When an operation changes the value at one index, which entries in your lookup table need to change?","Suppose 7 leaves index 0 and later appears at index 2. Which index should the next operation on 7 use?"],englishPseudocode:{javascript:`FUNCTION replace the values in the array
    Record the index of each starting value in a lookup table

    For each pair of old and new values in the given order
        Find the index of the old value in the table
        Remove the old value from the table
        Write the new value into the array at that index
        Record that the new value now lives at that index

    Return the updated array`,python:`CLASS Solution
    FUNCTION replace the values in the array
        Record the index of each starting value in a lookup table

        For each pair of old and new values in the given order
            Remove the old value from the table and keep its index
            Write the new value into the array at that index
            Record that the new value now lives at that index

        Return the updated array`},explanation:`Before each operation, every current array value has exactly one entry pointing to its index. This holds at the start because the array values are distinct. The problem guarantees that the old value exists and the new value is absent when the operation runs. The old entry therefore identifies the one slot to update. Removing that entry and recording the new value at the same index restores the table for the next operation.

A replacement can introduce a value that a later operation changes again. It can also bring a previously removed value back at a different index. Updating the table after every operation handles both cases.`,timeComplexity:"O(N + M) expected",spaceComplexity:"O(N) auxiliary space",variables:{N:"number of elements in nums",M:"number of replacement operations"},timeComplexityBreakdown:{variables:"N is the array length and M is the number of operations.",phases:[{label:"Record the index of each of the N starting values",cost:"O(N) expected"},{label:"Look up and replace one value for each of the M operations",cost:"O(M) expected"}],simplifications:["O(N) + O(M) = O(N + M) expected time. Each operation makes a fixed number of hash table accesses and one array write."],note:"The table holds at most N current values. Each replacement reuses an existing array slot, so the updated input array also serves as the output."},example:`nums = [7, 4, 9]
operations = [[7, 2], [9, 7], [7, 5], [2, 8]]
Output = [8, 4, 5]`,walkthrough:`Start with [7, 4, 9]. The table records 7 at index 0, 4 at index 1, and 9 at index 2.

1. Replace 7 with 2. Look up 7 and get index 0. Remove 7 from the table, write 2 at index 0, and record 2 there. The array is [2, 4, 9].
2. Replace 9 with 7. Look up 9 and get index 2. Remove 9 from the table, write 7 at index 2, and record 7 there. The array is [2, 4, 7]. The value 7 has returned at a different index.
3. Replace 7 with 5. The current table gives index 2 for 7. Replace that entry with 5 at index 2 and update the array to [2, 4, 5].
4. Replace 2 with 8. The first operation recorded 2 at index 0. Replace it with 8 there and record the new entry. Return [8, 4, 5].`,pythonWalkthrough:`Start with [7, 4, 9]. The table records 7 at index 0, 4 at index 1, and 9 at index 2.

1. Replace 7 with 2. Look up 7 and get index 0. Remove 7 from the table, write 2 at index 0, and record 2 there. The array is [2, 4, 9].
2. Replace 9 with 7. Look up 9 and get index 2. Remove 9 from the table, write 7 at index 2, and record 7 there. The array is [2, 4, 7]. The value 7 has returned at a different index.
3. Replace 7 with 5. The current table gives index 2 for 7. Replace that entry with 5 at index 2 and update the array to [2, 4, 5].
4. Replace 2 with 8. The first operation recorded 2 at index 0. Replace it with 8 there and record the new entry. Return [8, 4, 5].`}],r={id:2295,date:e,comparison:t,solutions:a};export{t as comparison,e as date,r as default,n as id,a as solutions};
