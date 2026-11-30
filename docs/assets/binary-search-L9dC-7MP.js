const n={744:{pseudocode:{javascript:`FUNCTION next greatest letter(letters, target)
    Set idx to the result of sorted index on _ with letters and target plus “\0”
    Return the entry in letters at (the remainder of idx divided by the length of letters)`,python:`FUNCTION nextGreatestLetter(letters, target)
    Set i to the result of calling bisect_right with letters, the character code of target, and key set to a function taking c and returning the character code of c
    Return letters at (the remainder when i is divided by the length of letters)`},javascript:{language:"javascript",label:"JavaScript",code:`function nextGreatestLetter(letters, target) {
    const idx = _.sortedIndex(letters, target + '\\0');
    return letters[idx % letters.length];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1385:{pseudocode:{javascript:`FUNCTION find the distance value(arr1, arr2, d)
    Sort arr2 in place from smallest to largest
    Set ans to 0
    For each x in arr1:
        Set i to the result of sorted index on _ with arr2 and x minus d
        If i equals the length of arr2 or the entry in arr2 at i is greater than (x plus d):
            Increase ans by one
    Return ans`,python:`FUNCTION findTheDistanceValue(arr1, arr2, d)
    Sort arr2 in place in ascending order
    Start ans at 0

    For each x in arr1:
        Set i to the first insertion position in sorted arr2 before equal entries for x minus d
        Add i reaches the position just past the end of arr2 or arr2 at i is greater than x plus d to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findTheDistanceValue(arr1, arr2, d) {
    arr2.sort((a, b) => a - b);
    let ans = 0;
    for (const x of arr1) {
        const i = _.sortedIndex(arr2, x - d);
        if (i === arr2.length || arr2[i] > x + d) {
            ++ans;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2563:{pseudocode:{javascript:`FUNCTION count fair pairs(nums, lower, upper)
    FUNCTION search(x, l)
        Set r to the length of nums
        While l is still before r:
            Set mid to the lower middle position between l and r
            If the entry in nums at mid is at least x:
                Set r to mid
            Otherwise:
                Set l to mid plus 1
        Return l
    Sort nums in place from smallest to largest
    Set ans to 0
    Scan nums from first to last, using i as the index:
        Set j to the result of search with lower minus the entry in nums at i and i plus 1
        Set k to the result of search with (upper minus the entry in nums at i) plus 1 and i plus 1
        Add k minus j to ans
    Return ans`,python:`FUNCTION countFairPairs(nums, lower, upper)
    Sort nums in place in ascending order
    Start ans at 0

    For each x in nums, counting i from 0:
        Set j to the result of calling bisect_left with nums, lower minus x, and lo set to i plus 1
        Set k to the result of calling bisect_left with nums, (upper minus x) plus 1, and lo set to i plus 1
        Add k minus j to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countFairPairs(nums, lower, upper) {
    const search = (x, l) => {
        let r = nums.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (nums[mid] >= x) {
                r = mid;
            }
            else {
                l = mid + 1;
            }
        }
        return l;
    };
    nums.sort((a, b) => a - b);
    let ans = 0;
    for (let i = 0; i < nums.length; ++i) {
        const j = search(lower - nums[i], i + 1);
        const k = search(upper - nums[i] + 1, i + 1);
        ans += k - j;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2824:{pseudocode:{javascript:`FUNCTION count pairs(nums, target)
    Sort nums in place from smallest to largest
    Set ans to 0
    FUNCTION search(x, r)
        Set l to 0
        While l is still before r:
            Set mid to the lower middle position between l and r
            If the entry in nums at mid is at least x:
                Set r to mid
            Otherwise:
                Set l to mid plus 1
        Return l
    Scan nums from first to last, using j as the index:
        Set i to the result of search with target minus the entry in nums at j and j
        Add i to ans
    Return ans`,python:`FUNCTION countPairs(nums, target)
    Sort nums in place in ascending order
    Start ans at 0

    For each x in nums, counting j from 0:
        Set i to the result of calling bisect_left with nums, target minus x, and hi set to j
        Add i to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countPairs(nums, target) {
    nums.sort((a, b) => a - b);
    let ans = 0;
    const search = (x, r) => {
        let l = 0;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (nums[mid] >= x) {
                r = mid;
            }
            else {
                l = mid + 1;
            }
        }
        return l;
    };
    for (let j = 0; j < nums.length; ++j) {
        const i = search(target - nums[j], j);
        ans += i;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
