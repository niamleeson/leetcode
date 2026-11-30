const n={506:{pseudocode:{javascript:`FUNCTION find relative ranks(score)
    Set n to the length of score
    Set idx to a list built from a record with length set to n using the rule taking _ and i and returning i
    Sort idx in place using the rule taking a and b and returning the difference between the entry in score at b and the entry in score at a
    Set top3 to a list containing “Gold Medal”, “Silver Medal” and “Bronze Medal”
    Set ans to a list with n slots
    For i from 0 up to but excluding n:
        If i is less than 3:
            Set the entry in ans at (the entry in idx at i) to the entry in top3 at i
        Otherwise:
            Set the entry in ans at (the entry in idx at i) to the result of to string on i plus 1
    Return ans`,python:`FUNCTION findRelativeRanks(score)
    Use n for the number of entries in score
    Use a list of the values in the integers from 0 up to but excluding n as idx
    Sort idx in place in ascending order, ordering each x by negative score at x
    Set top3 to a list containing "Gold Medal", "Silver Medal", and "Bronze Medal"
    Prepare ans with n slots, each initially holding no value

    For each j in idx, counting i from 0:
        Set ans at j to top3 at i if i is less than 3, otherwise i plus 1 as text
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findRelativeRanks(score) {
    const n = score.length;
    const idx = Array.from({ length: n }, (_, i) => i);
    idx.sort((a, b) => score[b] - score[a]);
    const top3 = ['Gold Medal', 'Silver Medal', 'Bronze Medal'];
    const ans = Array(n);
    for (let i = 0; i < n; i++) {
        if (i < 3) {
            ans[idx[i]] = top3[i];
        }
        else {
            ans[idx[i]] = (i + 1).toString();
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},581:{pseudocode:{javascript:`FUNCTION find unsorted subarray(nums)
    Set arr to a list containing all entries of nums
    Sort arr in place from smallest to largest
    Assign simultaneously: l receives 0, r receives the last index of arr
    While l has not passed r and the entry in arr at l equals the entry in nums at l:
        Increase l by one
    While l has not passed r and the entry in arr at r equals the entry in nums at r:
        Decrease r by one
    Return the number of positions from l through r, counting both ends`,python:`FUNCTION findUnsortedSubarray(nums)
    Use a sorted copy of nums in ascending order as arr
    Set l to 0 and r to the last index of nums

    While l is at most r and nums at l equals arr at l:
        Move l one position forward

    While l is at most r and nums at r equals arr at r:
        Move r one position back
    Return the number of positions in the window, including both ends`},javascript:{language:"javascript",label:"JavaScript",code:`function findUnsortedSubarray(nums) {
    const arr = [...nums];
    arr.sort((a, b) => a - b);
    let [l, r] = [0, arr.length - 1];
    while (l <= r && arr[l] === nums[l]) {
        ++l;
    }
    while (l <= r && arr[r] === nums[r]) {
        --r;
    }
    return r - l + 1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},628:{pseudocode:{javascript:`FUNCTION maximum product(nums)
    Sort nums in place from smallest to largest
    Set n to the length of nums
    Set a to (the product of the entry in nums at (n minus 1) and the entry in nums at (n minus 2)) times the entry in nums at (n minus 3)
    Set b to (the product of the entry in nums at (n minus 1) and the first entry of nums) times the entry in nums at 1
    Return the greater of a and b`,python:`FUNCTION maximumProduct(nums)
    Sort nums in place in ascending order
    Set a to (the last item in nums times nums at negative 2) times nums at negative 3
    Set b to (the last item in nums times the first entry in nums) times nums at 1
    Return the greater of a and b`},javascript:{language:"javascript",label:"JavaScript",code:`function maximumProduct(nums) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const a = nums[n - 1] * nums[n - 2] * nums[n - 3];
    const b = nums[n - 1] * nums[0] * nums[1];
    return Math.max(a, b);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},826:{pseudocode:{javascript:`FUNCTION max profit assignment(difficulty, profit, worker)
    Set n to the length of profit
    Sort worker in place from smallest to largest
    Set jobs to a list built from a record with length set to n using the rule taking _ and i and returning a list containing the entry in difficulty at i and the entry in profit at i
    Sort jobs in place from smallest to largest by each entry’s first field
    Assign simultaneously: ans receives 0, mx receives 0, i receives 0
    For each w in worker:
        While i is less than n and the first entry of the entry in jobs at i is at most w:
            Update mx only if the entry in jobs at (the value of i before increasing it by one) then 1 is larger
        Add mx to ans
    Return ans`,python:`FUNCTION maxProfitAssignment(difficulty, profit, worker)
    Sort worker in place in ascending order
    Use a sorted copy of the corresponding entries of difficulty and profit in parallel in ascending order as jobs
    Set ans, mx, and i to 0

    For each w in worker:
        While i is less than the length of jobs and the entry for (i, 0) in jobs is at most w:
            Keep the entry for (i, 1) in jobs as mx if it is larger than the current value
            Move i one position forward
        Add mx to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maxProfitAssignment(difficulty, profit, worker) {
    const n = profit.length;
    worker.sort((a, b) => a - b);
    const jobs = Array.from({ length: n }, (_, i) => [difficulty[i], profit[i]]);
    jobs.sort((a, b) => a[0] - b[0]);
    let [ans, mx, i] = [0, 0, 0];
    for (const w of worker) {
        while (i < n && jobs[i][0] <= w) {
            mx = Math.max(mx, jobs[i++][1]);
        }
        ans += mx;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},976:{pseudocode:{javascript:`FUNCTION largest perimeter(nums)
    Sort nums in place from smallest to largest
    For i from the last index of nums down to but excluding 1:
        Unpack the portion of nums from i minus 2 up to but excluding i plus 1 into a, b, c, in order
        If (a plus b) is greater than c:
            Return (a plus b) plus c
    Return 0`,python:`FUNCTION largestPerimeter(nums)
    Sort nums in place in ascending order

    For i from the last index of nums down to but excluding 1:
        If the value the entry before position i in nums plus nums at (i minus 2), also saved as c is greater than nums at i:
            Return c plus nums at i
    Return 0`},javascript:{language:"javascript",label:"JavaScript",code:`function largestPerimeter(nums) {
    nums.sort((a, b) => a - b);
    for (let i = nums.length - 1; i > 1; --i) {
        const [a, b, c] = nums.slice(i - 2, i + 1);
        if (a + b > c) {
            return a + b + c;
        }
    }
    return 0;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1051:{pseudocode:{javascript:`FUNCTION height checker(heights)
    Keep a copy of heights sorted from smallest to largest as expected
    Return the result of combining entries of heights using the rule taking acc, cur and i and returning acc plus (1 if cur differs from the entry in expected at i, otherwise 0), starting with 0`,python:`FUNCTION heightChecker(heights)
    Use a sorted copy of heights in ascending order as expected
    Return the sum of a sequence of a differs from b, for each a and b in the corresponding entries of heights and expected in parallel`},javascript:{language:"javascript",label:"JavaScript",code:`function heightChecker(heights) {
    const expected = [...heights].sort((a, b) => a - b);
    return heights.reduce((acc, cur, i) => acc + (cur !== expected[i] ? 1 : 0), 0);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1122:{pseudocode:{javascript:`FUNCTION relative sort array(arr1, arr2)
    Set pos to an empty dictionary
    Scan arr2 from first to last, using i as the index:
        Store i under the entry in arr2 at i in pos
    Set arr to an empty list
    For each x in arr1:
        Set j to the value stored under x in pos if present, otherwise the length of arr2
        Append a list containing j and x to arr
    Sort arr in place using the rule taking a and b and returning the difference between the first entry of a and the first entry of b if its test succeeds, otherwise the difference between the entry in a at 1 and the entry in b at 1
    Return a list built in order: for each entry a in arr, include the entry in a at 1`,python:`FUNCTION relativeSortArray(arr1, arr2)
    Build a new map for pos:
        For each x in arr2, counting i from 0:
            Use x as the key and record i for it
    Return a sorted copy of arr1 in ascending order, ordering each x by the value for x in pos (use 1000 plus x if missing)`},javascript:{language:"javascript",label:"JavaScript",code:`function relativeSortArray(arr1, arr2) {
    const pos = new Map();
    for (let i = 0; i < arr2.length; ++i) {
        pos.set(arr2[i], i);
    }
    const arr = [];
    for (const x of arr1) {
        const j = pos.get(x) ?? arr2.length;
        arr.push([j, x]);
    }
    arr.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return arr.map(a => a[1]);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1200:{pseudocode:{javascript:`FUNCTION minimum abs difference(arr)
    Sort arr in place from smallest to largest
    Set mi to 1 shifted left by 30
    Set n to the length of arr
    For i from 0 up to but excluding n minus 1:
        Update mi only if the difference between the entry just after position i in arr and the entry in arr at i is smaller
    Start ans with no collected answers
    For i from 0 up to but excluding n minus 1:
        If (the difference between the entry just after position i in arr and the entry in arr at i) equals mi:
            Include a list containing the entry in arr at i and the entry just after position i in arr in ans
    Return ans`,python:`FUNCTION minimumAbsDifference(arr)
    Sort arr in place in ascending order
    Set mi to the smallest value in a sequence of b minus a, for each a and b in the result of calling pairwise with arr
    Build a new list for the answer:
        For each a and b in the result of calling pairwise with arr:
            If b minus a equals mi:
                Append a list containing a and b to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function minimumAbsDifference(arr) {
    arr.sort((a, b) => a - b);
    let mi = 1 << 30;
    const n = arr.length;
    for (let i = 0; i < n - 1; ++i) {
        mi = Math.min(mi, arr[i + 1] - arr[i]);
    }
    const ans = [];
    for (let i = 0; i < n - 1; ++i) {
        if (arr[i + 1] - arr[i] === mi) {
            ans.push([arr[i], arr[i + 1]]);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1233:{pseudocode:{javascript:`FUNCTION remove subfolders(folder)
    Set s to the entry in folder at 1
    Return the entries kept in order by selecting each entry x in folder sorted in place by text order for which the test for x starts with s plus “/” fails and the result of assigning s the value x`,python:`FUNCTION removeSubfolders(folder)
    Sort folder in place in ascending order
    Set ans to a list containing the first entry in folder

    For each f in the portion of folder starting at 1:
        Set m to the length of the last item in ans and n to the length of f
        If m is at least n or not (the last item in ans equals the portion of f stopping before m and f at m equals "/"):
            Append f to ans
    Return ans`}},1331:{pseudocode:{javascript:`FUNCTION array rank transform(arr)
    Keep a copy of arr sorted from smallest to largest as t
    Set m to 0
    Scan t from first to last, using i as the index:
        If i equals 0 or the entry in t at i differs from the entry just before position i in t:
            Set the entry in t at (the value of m before increasing it by one) to the entry in t at i
    FUNCTION search(t, right, x)
        Start left at position zero
        While left is still before right:
            Set mid to the lower middle position between left and right
            If the entry in t at mid is greater than x:
                Keep the middle position as the new right boundary
            Otherwise:
                Continue searching strictly to the right of the middle position
        Return left
    Start ans with no collected answers
    For each x in arr:
        Include the result of search with t, m and x in ans
    Return ans`,python:`FUNCTION arrayRankTransform(arr)
    Use a sorted copy of a set of the distinct values in arr in ascending order as t
    Build a new list for the answer:
        For each x in arr:
            Append the first insertion position in sorted t after equal entries for x to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function arrayRankTransform(arr) {
    const t = [...arr].sort((a, b) => a - b);
    let m = 0;
    for (let i = 0; i < t.length; ++i) {
        if (i === 0 || t[i] !== t[i - 1]) {
            t[m++] = t[i];
        }
    }
    const search = (t, right, x) => {
        let left = 0;
        while (left < right) {
            const mid = (left + right) >> 1;
            if (t[mid] > x) {
                right = mid;
            }
            else {
                left = mid + 1;
            }
        }
        return left;
    };
    const ans = [];
    for (const x of arr) {
        ans.push(search(t, m, x));
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1502:{pseudocode:{javascript:`FUNCTION can make arithmetic progression(arr)
    Sort arr in place from smallest to largest
    Set n to the length of arr
    Set d to the difference between the entry in arr at 1 and the first entry of arr
    For i from 2 up to but excluding n:
        If (the difference between the entry in arr at i and the entry just before position i in arr) differs from d:
            Return false
    Return true`,python:`FUNCTION canMakeArithmeticProgression(arr)
    Sort arr in place in ascending order
    Set d to arr at 1 minus the first entry in arr
    Return whether every value in a sequence of b minus a equals d, for each a and b in the result of calling pairwise with arr is true`}},1913:{pseudocode:{javascript:`FUNCTION max product difference(nums)
    Sort nums in place from smallest to largest
    Set n to the length of nums
    Set ans to (the product of the entry in nums at (n minus 1) and the entry in nums at (n minus 2)) minus (the product of the first entry of nums and the entry in nums at 1)
    Return ans`,python:`FUNCTION maxProductDifference(nums)
    Sort nums in place in ascending order
    Return (the last item in nums times nums at negative 2) minus (the first entry in nums times nums at 1)`}},1984:{pseudocode:{javascript:`FUNCTION minimum difference(nums, k)
    Sort nums in place from smallest to largest
    Set n to the length of nums
    Set ans to the difference between the entry in nums at (n minus 1) and the first entry of nums
    Set i to 0
    While ((i plus k) minus 1) is less than n, increasing i by one after each pass:
        Update ans only if the difference between the entry in nums at ((i plus k) minus 1) and the entry in nums at i is smaller
    Return ans`,python:`FUNCTION minimumDifference(nums, k)
    Sort nums in place in ascending order
    Return the smallest value in a sequence of nums at ((i plus k) minus 1) minus nums at i, for i from 0 through the length of nums minus k`},javascript:{language:"javascript",label:"JavaScript",code:`function minimumDifference(nums, k) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let ans = nums[n - 1] - nums[0];
    for (let i = 0; i + k - 1 < n; i++) {
        ans = Math.min(nums[i + k - 1] - nums[i], ans);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2037:{pseudocode:{javascript:`FUNCTION min moves to seat(seats, students)
    Sort seats in place from smallest to largest
    Sort students in place from smallest to largest
    Return the result of combining entries of seats using the rule taking acc, seat and i and returning acc plus the absolute value of seat minus the entry in students at i, starting with 0`,python:`FUNCTION minMovesToSeat(seats, students)
    Sort seats in place in ascending order
    Sort students in place in ascending order
    Return the sum of a sequence of the absolute value of a minus b, for each a and b in the corresponding entries of seats and students in parallel`},javascript:{language:"javascript",label:"JavaScript",code:`function minMovesToSeat(seats, students) {
    seats.sort((a, b) => a - b);
    students.sort((a, b) => a - b);
    return seats.reduce((acc, seat, i) => acc + Math.abs(seat - students[i]), 0);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2089:{pseudocode:{javascript:`FUNCTION target indices(nums, target)
    Sort nums in place from smallest to largest
    Start ans with no collected answers
    Scan nums from first to last, using i as the index:
        If the entry in nums at i equals target:
            Include i in ans
    Return ans`,python:`FUNCTION targetIndices(nums, target)
    Sort nums in place in ascending order
    Build a new list for the answer:
        For each v in nums, counting i from 0:
            If v equals target:
                Append i to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function targetIndices(nums, target) {
    nums.sort((a, b) => a - b);
    let ans = [];
    for (let i = 0; i < nums.length; ++i) {
        if (nums[i] == target) {
            ans.push(i);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2161:{pseudocode:{javascript:`FUNCTION pivot array(nums, pivot)
    Start ans with no collected answers
    For each x in nums:
        If x is less than pivot:
            Include x in ans
    For each x in nums:
        If x equals pivot:
            Include x in ans
    For each x in nums:
        If x is greater than pivot:
            Include x in ans
    Return ans`,python:`FUNCTION pivotArray(nums, pivot)
    Set a to an empty list, b to an empty list, and c to an empty list

    For each x in nums:
        If x is less than pivot:
            Append x to a
        Otherwise, if x equals pivot:
            Append x to b
        Otherwise:
            Append x to c
    Return (a plus b) plus c`},javascript:{language:"javascript",label:"JavaScript",code:`function pivotArray(nums, pivot) {
    const ans = [];
    for (const x of nums) {
        if (x < pivot) {
            ans.push(x);
        }
    }
    for (const x of nums) {
        if (x === pivot) {
            ans.push(x);
        }
    }
    for (const x of nums) {
        if (x > pivot) {
            ans.push(x);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2418:{pseudocode:{javascript:`FUNCTION sort people(names, heights)
    Set n to the length of names
    Set idx to a list with n slots
    For i from 0 up to but excluding n:
        Set the entry in idx at i to i
    Sort idx in place using the rule taking i and j and returning the difference between the entry in heights at j and the entry in heights at i
    Start ans with no collected answers
    For each i in idx:
        Include the entry in names at i in ans
    Return ans`,python:`FUNCTION sortPeople(names, heights)
    Use a list of the values in each index of heights, from first to last as idx
    Sort idx in place in ascending order, ordering each i by negative heights at i
    Build a new list for the answer:
        For each i in idx:
            Append names at i to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function sortPeople(names, heights) {
    const n = names.length;
    const idx = new Array(n);
    for (let i = 0; i < n; ++i) {
        idx[i] = i;
    }
    idx.sort((i, j) => heights[j] - heights[i]);
    const ans = [];
    for (const i of idx) {
        ans.push(names[i]);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2706:{pseudocode:{javascript:`FUNCTION buy choco(prices, money)
    Sort prices in place from smallest to largest
    Set cost to the sum of the first entry of prices and the entry in prices at 1
    Return money if money is less than cost, otherwise money minus cost`,python:`FUNCTION buyChoco(prices, money)
    Sort prices in place in ascending order
    Set cost to the first entry in prices plus prices at 1
    If money is less than cost:
        Return money
    Otherwise, return money minus cost`},javascript:{language:"javascript",label:"JavaScript",code:`function buyChoco(prices, money) {
    prices.sort((a, b) => a - b);
    const cost = prices[0] + prices[1];
    return money < cost ? money : money - cost;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2785:{pseudocode:{javascript:`FUNCTION sort vowels(s)
    Set vowels to a list containing “a”, “e”, “i”, “o”, “u”, “A”, “E”, “I”, “O” and “U”
    Set vs to the entries kept in order by selecting each entry c in the characters of s for which vowels contains c sorted in place by text order
    Start ans with no collected answers
    Set j to 0
    For each c in s:
        Include the entry in vs at (the value of j before increasing it by one) if vowels contains c, otherwise c in ans
    Return ans joined without a separator`,python:`FUNCTION sortVowels(s)
    Build a new list for vs:
        For each c in s:
            If c in lowercase is in "aeiou":
                Append c to the new list
    Sort vs in place in ascending order
    Use a list of the values in s as cs
    Start j at 0

    For each c in cs, counting i from 0:
        If c in lowercase is in "aeiou":
            Set cs at i to vs at j
            Move j one position forward
    Return cs joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function sortVowels(s) {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    const vs = s
        .split('')
        .filter(c => vowels.includes(c))
        .sort();
    const ans = [];
    let j = 0;
    for (const c of s) {
        ans.push(vowels.includes(c) ? vs[j++] : c);
    }
    return ans.join('');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2966:{pseudocode:{javascript:`FUNCTION divide array(nums, k)
    Sort nums in place from smallest to largest
    Start ans with no collected answers
    Set i to 0
    While i is less than the length of nums, setting i to i plus 3 after each pass:
        Set t to the portion of nums from i up to but excluding i plus 3
        If (the difference between the entry in t at 2 and the first entry of t) is greater than k:
            Return an empty list
        Include t in ans
    Return ans`,python:`FUNCTION divideArray(nums, k)
    Sort nums in place in ascending order
    Collect the answers in an initially empty list called ans
    Use n for the number of entries in nums

    For i from 0 toward n (exclusive), stepping by 3:
        Take the portion of nums starting at i stopping before i plus 3 as t
        If t at 2 minus t at 0 is greater than k:
            Return an empty list
        Append t to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function divideArray(nums, k) {
    nums.sort((a, b) => a - b);
    const ans = [];
    for (let i = 0; i < nums.length; i += 3) {
        const t = nums.slice(i, i + 3);
        if (t[2] - t[0] > k) {
            return [];
        }
        ans.push(t);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
