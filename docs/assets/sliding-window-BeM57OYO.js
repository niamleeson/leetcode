const n={643:{pseudocode:{javascript:`FUNCTION find max average(nums, k)
    Set s to 0
    For i from 0 up to but excluding k:
        Add the entry in nums at i to s
    Set ans to s
    For i from k up to but excluding the length of nums:
        Add the difference between the entry in nums at i and the entry in nums at (i minus k) to s
        Update ans only if s is larger
    Return ans divided by k`,python:`FUNCTION findMaxAverage(nums, k)
    Set ans and s to the sum of the portion of nums stopping before k

    For i from k up to but excluding the length of nums:
        Add nums at i minus nums at (i minus k) to s
        Keep s as ans if it is larger than the current value
    Return ans divided by k`},javascript:{language:"javascript",label:"JavaScript",code:`function findMaxAverage(nums, k) {
    let s = 0;
    for (let i = 0; i < k; ++i) {
        s += nums[i];
    }
    let ans = s;
    for (let i = k; i < nums.length; ++i) {
        s += nums[i] - nums[i - k];
        ans = Math.max(ans, s);
    }
    return ans / k;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1052:{pseudocode:{javascript:`FUNCTION max satisfied(customers, grumpy, minutes)
    Assign simultaneously: cnt receives 0, tot receives 0
    For i from 0 up to but excluding minutes:
        Add the product of the entry in customers at i and the entry in grumpy at i to cnt
        Add the product of the entry in customers at i and (the entry in grumpy at i bitwise XOR 1) to tot
    Set mx to cnt
    For i from minutes up to but excluding the length of customers:
        Add the product of the entry in customers at i and the entry in grumpy at i to cnt
        Subtract the product of the entry in customers at (i minus minutes) and the entry in grumpy at (i minus minutes) from cnt
        Update mx only if cnt is larger
        Add the product of the entry in customers at i and (the entry in grumpy at i bitwise XOR 1) to tot
    Return tot plus mx`,python:`FUNCTION maxSatisfied(customers, grumpy, minutes)
    Set mx and cnt to the sum of a sequence of c times g, for each c and g in the corresponding entries of the portion of customers stopping before minutes and grumpy in parallel

    For i from minutes up to but excluding the length of customers:
        Add customers at i times grumpy at i to cnt
        Subtract customers at (i minus minutes) times grumpy at (i minus minutes) from cnt
        Keep cnt as mx if it is larger than the current value
    Return the sum of a sequence of c times (g bitwise XOR 1), for each c and g in the corresponding entries of customers and grumpy in parallel plus mx`},javascript:{language:"javascript",label:"JavaScript",code:`function maxSatisfied(customers, grumpy, minutes) {
    let [cnt, tot] = [0, 0];
    for (let i = 0; i < minutes; ++i) {
        cnt += customers[i] * grumpy[i];
        tot += customers[i] * (grumpy[i] ^ 1);
    }
    let mx = cnt;
    for (let i = minutes; i < customers.length; ++i) {
        cnt += customers[i] * grumpy[i];
        cnt -= customers[i - minutes] * grumpy[i - minutes];
        mx = Math.max(mx, cnt);
        tot += customers[i] * (grumpy[i] ^ 1);
    }
    return tot + mx;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1343:{pseudocode:{javascript:`FUNCTION num of subarrays(arr, k, threshold)
    Multiply threshold by k
    Set s to the result of combining entries of the portion of arr from 0 up to but excluding k using the rule taking acc and cur and returning acc plus cur, starting with 0
    Set ans to 1 if s is at least threshold, otherwise 0
    For i from k up to but excluding the length of arr:
        Add the difference between the entry in arr at i and the entry in arr at (i minus k) to s
        Add 1 if s is at least threshold, otherwise 0 to ans
    Return ans`,python:`FUNCTION numOfSubarrays(arr, k, threshold)
    Multiply threshold by k
    Use the sum of the portion of arr stopping before k as s
    Set ans to s is at least threshold converted to an integer

    For i from k up to but excluding the length of arr:
        Add arr at i minus arr at (i minus k) to s
        Add s is at least threshold converted to an integer to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function numOfSubarrays(arr, k, threshold) {
    threshold *= k;
    let s = arr.slice(0, k).reduce((acc, cur) => acc + cur, 0);
    let ans = s >= threshold ? 1 : 0;
    for (let i = k; i < arr.length; ++i) {
        s += arr[i] - arr[i - k];
        ans += s >= threshold ? 1 : 0;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1461:{pseudocode:{javascript:`FUNCTION has all codes(s, k)
    Set n to the length of s
    Set m to 1 shifted left by k
    If ((n minus k) plus 1) is less than m:
        Return false
    Set ss to an empty set
    Set i to 0
    While (i plus k) is at most n, increasing i by one after each pass:
        Add the portion of s from i up to but excluding i plus k to ss
    Return whether the size of ss equals m`,python:`FUNCTION hasAllCodes(s, k)
    Use n for the number of entries in s
    Set m to 1 shifted left by k
    If (n minus k) plus 1 is less than m:
        Return false
    Build a new set for ss:
        For i from 0 through n minus k:
            Include the portion of s starting at i stopping before i plus k once among the distinct results
    Return the length of ss equals m`},javascript:{language:"javascript",label:"JavaScript",code:`function hasAllCodes(s, k) {
    const n = s.length;
    const m = 1 << k;
    if (n - k + 1 < m) {
        return false;
    }
    const ss = new Set();
    for (let i = 0; i + k <= n; ++i) {
        ss.add(s.slice(i, i + k));
    }
    return ss.size === m;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1876:{pseudocode:{javascript:`FUNCTION count good substrings(s)
    Set ans to 0
    Set n to the length of s
    Set l to 0
    Set r to 0
    Set mask to 0
    While r is less than n, increasing r by one after each pass:
        Set x to the difference between the character code at index r in s and the character code at index 0 in “a”
        While (mask shifted right by x) bitwise AND 1:
            Set y to the difference between the character code at index the value of l before increasing it by one in s and the character code at index 0 in “a”
            Set mask to mask bitwise XOR (1 shifted left by y)
        Set mask to mask bitwise OR (1 shifted left by x)
        Add 1 if (the number of positions from l through r, counting both ends) is at least 3, otherwise 0 to ans
    Return ans`,python:`FUNCTION countGoodSubstrings(s)
    Set ans, mask, and l to 0

    For each x in the results of applying a function taking c and returning the character code of c minus 97 to each value in s, counting r from 0:
        While the last binary digit of mask shifted right by x:
            Set y to the character code of s at l minus 97
            Set mask to mask bitwise XOR (1 shifted left by y)
            Move l one position forward
        Set mask to mask bitwise OR (1 shifted left by x)
        Add the number of positions in the window, including both ends is at least 3 converted to an integer to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countGoodSubstrings(s) {
    let ans = 0;
    const n = s.length;
    for (let l = 0, r = 0, mask = 0; r < n; ++r) {
        const x = s.charCodeAt(r) - 'a'.charCodeAt(0);
        while ((mask >> x) & 1) {
            const y = s.charCodeAt(l++) - 'a'.charCodeAt(0);
            mask ^= 1 << y;
        }
        mask |= 1 << x;
        ans += r - l + 1 >= 3 ? 1 : 0;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2379:{pseudocode:{javascript:`FUNCTION minimum recolors(blocks, k)
    Set cnt to 0
    For i from 0 up to but excluding k:
        Add 1 if the entry in blocks at i equals “W”, otherwise 0 to cnt
    Set ans to cnt
    For i from k up to but excluding the length of blocks:
        Add 1 if the entry in blocks at i equals “W”, otherwise 0 to cnt
        Subtract 1 if the entry in blocks at (i minus k) equals “W”, otherwise 0 from cnt
        Update ans only if cnt is smaller
    Return ans`,python:`FUNCTION minimumRecolors(blocks, k)
    Set ans and cnt to the number of occurrences of "W" in the portion of blocks stopping before k

    For i from k up to but excluding the length of blocks:
        Add blocks at i equals "W" to cnt
        Subtract blocks at (i minus k) equals "W" from cnt
        Keep cnt as ans if it is smaller than the current value
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function minimumRecolors(blocks, k) {
    let cnt = 0;
    for (let i = 0; i < k; ++i) {
        cnt += blocks[i] === 'W' ? 1 : 0;
    }
    let ans = cnt;
    for (let i = k; i < blocks.length; ++i) {
        cnt += blocks[i] === 'W' ? 1 : 0;
        cnt -= blocks[i - k] === 'W' ? 1 : 0;
        ans = Math.min(ans, cnt);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2958:{pseudocode:{javascript:`FUNCTION max subarray length(nums, k)
    Set ans to 0
    Set cnt to an empty dictionary
    Set l to 0
    Set r to 0
    While r is less than the length of nums, increasing r by one after each pass:
        Count one more occurrence of the entry in nums at r in cnt, starting at zero for a new key
        While the value stored under the entry in nums at r in cnt is greater than k:
            Store the difference between the value stored under the entry in nums at l in cnt and 1 under the entry in nums at l in cnt
            Increase l by one
        Keep the larger of ans and the length from l through r, including both ends
    Return ans`,python:`FUNCTION maxSubarrayLength(nums, k)
    Set ans and l to 0
    Set cnt to a map that initializes each missing key to zero

    For each x in nums, counting r from 0:
        Add 1 to the value recorded for x in cnt

        While the value recorded for x in cnt is greater than k:
            Subtract 1 from the value recorded for nums at l in cnt
            Move l one position forward
        Update ans if this window is longer
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maxSubarrayLength(nums, k) {
    let ans = 0;
    const cnt = new Map();
    for (let l = 0, r = 0; r < nums.length; ++r) {
        cnt.set(nums[r], (cnt.get(nums[r]) ?? 0) + 1);
        while (cnt.get(nums[r]) > k) {
            cnt.set(nums[l], cnt.get(nums[l]) - 1);
            ++l;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
