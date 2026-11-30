const n={576:{pseudocode:{javascript:`FUNCTION find paths(m, n, max move, start row, start column)
    Set f to a list built from a record with length set to m using the rule returning a list built from a record with length set to n using the rule returning a list with max move plus 1 slots filled with negative 1
    Set mod to 1000000007
    Set dirs to a list containing negative 1, 0, 1, 0 and negative 1
    FUNCTION dfs(i, j, k)
        If i is less than 0 or i is at least m or j is less than 0 or j is at least n:
            Return 1 if k is at least 0, otherwise 0
        If k is at most 0:
            Return 0
        If the entry in f at i, j then k differs from negative 1:
            Return the entry in f at i, j then k
        Set ans to 0
        For d from 0 up to but excluding 4:
            Assign simultaneously: x receives i plus the entry in dirs at d, y receives j plus the entry in dirs at (d plus 1)
            Set ans to the remainder of (ans plus the answer from exploring x, y and k minus 1) divided by mod
        Return the result of assigning the entry in f at i, j then k the value ans
    Return the answer from exploring start row, start column and max move`,python:`FUNCTION findPaths(m, n, max move, start row, start column)
    Remember all previous results by their arguments and reuse them on a matching call
    FUNCTION dfs(i, j, k)
        If not (0 is at most i and i is less than m) or not (0 is at most j and j is less than n):
            Return k is at least 0 converted to an integer
        If k is at most 0:
            Return 0
        Start ans at 0

        For each a and b in the result of calling pairwise with dirs:
            Set x to i plus a and y to j plus b
            Set ans to the remainder when (ans plus the result of exploring with dfs using i set to x, j set to y, and k set to k minus 1) is divided by mod
        Return ans

    Set mod to (10 raised to the power of 9) plus 7
    Set dirs to a tuple containing negative 1, 0, 1, 0, and negative 1
    Return the result of exploring with dfs using i set to start row, j set to start column, and k set to max move`},javascript:{language:"javascript",label:"JavaScript",code:`function findPaths(m, n, maxMove, startRow, startColumn) {
    const f = Array.from({ length: m }, () => Array.from({ length: n }, () => Array(maxMove + 1).fill(-1)));
    const mod = 1000000007;
    const dirs = [-1, 0, 1, 0, -1];
    const dfs = (i, j, k) => {
        if (i < 0 || i >= m || j < 0 || j >= n) {
            return k >= 0 ? 1 : 0;
        }
        if (k <= 0) {
            return 0;
        }
        if (f[i][j][k] !== -1) {
            return f[i][j][k];
        }
        let ans = 0;
        for (let d = 0; d < 4; ++d) {
            const [x, y] = [i + dirs[d], j + dirs[d + 1]];
            ans = (ans + dfs(x, y, k - 1)) % mod;
        }
        return (f[i][j][k] = ans);
    };
    return dfs(startRow, startColumn, maxMove);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},650:{pseudocode:{javascript:`FUNCTION min steps(n)
    Set memo to a dictionary initialized from a list containing a list containing 1 and 0
    FUNCTION dfs(size)
        If an answer is already saved in memo for size:
            Reuse the saved answer in memo for size
        Set best to size
        Set copies to 2
        While (copies times copies) is at most size, increasing copies by one after each pass:
            If size is divisible by copies:
                Update best only if the sum of the answer from exploring size divided by copies and copies is smaller
        Save best in memo as the answer for size
        Return the best result found so far
    Return the answer from exploring n`,python:`FUNCTION minSteps(n)
    Remember all previous results by their arguments and reuse them on a matching call
    FUNCTION dfs(n)
        If n equals 1:
            Return 0
        Set i to 2 and ans to n

        While i times i is at most n:
            If n is divisible by i:
                Keep the result of exploring with dfs using n set to n divided by i, rounded down plus i as ans if it is smaller than the current value
            Add 1 to i
        Return ans

    Return the result of exploring with dfs using n`},javascript:{language:"javascript",label:"JavaScript",code:`function minSteps(n) {
    const memo = new Map([[1, 0]]);
    function dfs(size) {
      if (memo.has(size)) return memo.get(size);
      let best = size;
      for (let copies = 2; copies * copies <= size; copies++) {
        if (size % copies === 0) {
          best = Math.min(best, dfs(size / copies) + copies);
        }
      }
      memo.set(size, best);
      return best;
    }
    return dfs(n);
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},718:{pseudocode:{javascript:`FUNCTION find length(nums1, nums2)
    Set m to the length of nums1
    Set n to the length of nums2
    Set f to a list built from a record with length set to m plus 1 using the rule taking _ and returning a list with n plus 1 slots filled with 0
    Set ans to 0
    For i from 1 up through m:
        For j from 1 up through n:
            If the entry just before position i in nums1 equals the entry just before position j in nums2:
                Set the cell at row i, column j in f to the sum of the cell diagonally above and to the left of row i, column j in f and 1
                Update ans only if the cell at row i, column j in f is larger
    Return ans`,python:`FUNCTION findLength(nums1, nums2)
    Set m to the length of nums1 and n to the length of nums2
    Prepare f with m plus 1 independent rows and n plus 1 columns, filling every entry with 0
    Start ans at 0

    For i from 1 through m:
        For j from 1 through n:
            If the entry before position i in nums1 equals the entry before position j in nums2:
                Set the entry for (i, j) in f to the entry for (i minus 1, j minus 1) in f plus 1
                Keep the entry for (i, j) in f as ans if it is larger than the current value
    Return ans`}},790:{pseudocode:{javascript:`FUNCTION num tilings(n)
    Set mod to 1000000007
    Set f to a list containing 1, 0, 0 and 0
    For i from 1 up through n:
        Set g to a list with 4 slots
        Set the first entry of g to the remainder of (((the sum of the first entry of f and the entry in f at 1) plus the entry in f at 2) plus the entry in f at 3) divided by mod
        Set the entry in g at 1 to the remainder of (the sum of the entry in f at 2 and the entry in f at 3) divided by mod
        Set the entry in g at 2 to the remainder of (the sum of the entry in f at 1 and the entry in f at 3) divided by mod
        Set the entry in g at 3 to the remainder of the first entry of f divided by mod
        Set f to g
    Return the first entry of f`,python:`FUNCTION numTilings(n)
    Set f to a list containing 1, 0, 0, and 0
    Set mod to (10 raised to the power of 9) plus 7

    For i from 1 through n:
        Prepare g with 4 slots, each initially holding 0
        Set g at 0 to the remainder when (((the first entry in f plus f at 1) plus f at 2) plus f at 3) is divided by mod
        Set g at 1 to the remainder when (f at 2 plus f at 3) is divided by mod
        Set g at 2 to the remainder when (f at 1 plus f at 3) is divided by mod
        Set g at 3 to the first entry in f
        Set f to g
    Return f at 0`},javascript:{language:"javascript",label:"JavaScript",code:`function numTilings(n) {
    const mod = 1000000007;
    let f = [1, 0, 0, 0];
    for (let i = 1; i <= n; ++i) {
        const g = Array(4);
        g[0] = (f[0] + f[1] + f[2] + f[3]) % mod;
        g[1] = (f[2] + f[3]) % mod;
        g[2] = (f[1] + f[3]) % mod;
        g[3] = f[0] % mod;
        f = g;
    }
    return f[0];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1043:{pseudocode:{javascript:`FUNCTION max sum after partitioning(arr, k)
    Set n to the length of arr
    Set f to a list with n plus 1 slots filled with 0
    For i from 1 up through n:
        Set mx to 0
        For j from i down to but excluding the greater of 0 and i minus k:
            Update mx only if the entry just before position j in arr is larger
            Update the entry in f at i only if the sum of the entry just before position j in f and (mx times ((i minus j) plus 1)) is larger
    Return the entry in f at n`,python:`FUNCTION maxSumAfterPartitioning(arr, k)
    Use n for the number of entries in arr
    Prepare f for every index from zero through n, with 0 as the initial value

    For i from 1 through n:
        Start mx at 0

        For j from i down to but excluding the greater of 0 and (i minus k):
            Keep the entry before position j in arr as mx if it is larger than the current value
            Keep f at (j minus 1) plus (mx times ((i minus j) plus 1)) as f at i if it is larger than the current value
    Return f at n`},javascript:{language:"javascript",label:"JavaScript",code:`function maxSumAfterPartitioning(arr, k) {
    const n = arr.length;
    const f = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; ++i) {
        let mx = 0;
        for (let j = i; j > Math.max(0, i - k); --j) {
            mx = Math.max(mx, arr[j - 1]);
            f[i] = Math.max(f[i], f[j - 1] + mx * (i - j + 1));
        }
    }
    return f[n];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1092:{pseudocode:{javascript:`FUNCTION shortest common supersequence(str1, str2)
    Set m to the length of str1
    Set n to the length of str2
    Set f to a list with a list with n plus 1 slots filled with 0 for each entry of a list with m plus 1 slots filled with 0
    For i from 1 up through m:
        For j from 1 up through n:
            If the entry just before position i in str1 equals the entry just before position j in str2:
                Set the cell at row i, column j in f to the sum of the cell diagonally above and to the left of row i, column j in f and 1
            Otherwise:
                Set the cell at row i, column j in f to the greater of the cell directly above row i, column j in f and the cell directly to the left of row i, column j in f
    Start ans with no collected answers
    Set i to m
    Set j to n
    While i is greater than 0 or j is greater than 0:
        If i equals 0:
            Include the entry in str2 at (the value of j after decreasing it by one) in ans
        Otherwise if j equals 0:
            Include the entry in str1 at (the value of i after decreasing it by one) in ans
        Otherwise:
            If the cell at row i, column j in f equals the cell directly above row i, column j in f:
                Include the entry in str1 at (the value of i after decreasing it by one) in ans
            Otherwise if the cell at row i, column j in f equals the cell directly to the left of row i, column j in f:
                Include the entry in str2 at (the value of j after decreasing it by one) in ans
            Otherwise:
                Include the entry in str1 at (the value of i after decreasing it by one) in ans
                Decrease j by one
    Return ans reversed in place joined without a separator`,python:`FUNCTION shortestCommonSupersequence(str1, str2)
    Set m to the length of str1 and n to the length of str2
    Prepare f with m plus 1 independent rows and n plus 1 columns, filling every entry with 0

    For i from 1 through m:
        For j from 1 through n:
            If the entry before position i in str1 equals the entry before position j in str2:
                Set the entry for (i, j) in f to the entry for (i minus 1, j minus 1) in f plus 1
            Otherwise:
                Set the entry for (i, j) in f to the greater of the entry for (i minus 1, j) in f and the entry for (i, j minus 1) in f
    Collect the answers in an initially empty list called ans
    Set i to m and j to n

    While i or j:
        If i equals 0:
            Move j one position back
            Append str2 at j to ans
        Otherwise, if j equals 0:
            Move i one position back
            Append str1 at i to ans
        Otherwise:
            If the entry for (i, j) in f equals the entry for (i minus 1, j) in f:
                Move i one position back
                Append str1 at i to ans
            Otherwise, if the entry for (i, j) in f equals the entry for (i, j minus 1) in f:
                Move j one position back
                Append str2 at j to ans
            Otherwise:
                Set i to i minus 1 and j to j minus 1 together, using the old values
                Append str1 at i to ans
    Return ans in reverse order joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function shortestCommonSupersequence(str1, str2) {
    const m = str1.length;
    const n = str2.length;
    const f = new Array(m + 1).fill(0).map(() => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; ++i) {
        for (let j = 1; j <= n; ++j) {
            if (str1[i - 1] == str2[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
            }
            else {
                f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);
            }
        }
    }
    let ans = [];
    let i = m;
    let j = n;
    while (i > 0 || j > 0) {
        if (i === 0) {
            ans.push(str2[--j]);
        }
        else if (j === 0) {
            ans.push(str1[--i]);
        }
        else {
            if (f[i][j] === f[i - 1][j]) {
                ans.push(str1[--i]);
            }
            else if (f[i][j] === f[i][j - 1]) {
                ans.push(str2[--j]);
            }
            else {
                ans.push(str1[--i]);
                --j;
            }
        }
    }
    return ans.reverse().join('');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1653:{pseudocode:{javascript:`FUNCTION minimum deletions(s)
    Set n to the length of s
    Set f to a list with n plus 1 slots filled with 0
    Set b to 0
    For i from 1 up through n:
        If the entry just before position i in s equals “b”:
            Set the entry in f at i to the entry just before position i in f
            Increase b by one
        Otherwise:
            Set the entry in f at i to the smaller of the sum of the entry just before position i in f and 1 and b
    Return the entry in f at n`,python:`FUNCTION minimumDeletions(s)
    Use n for the number of entries in s
    Prepare f for every index from zero through n, with 0 as the initial value
    Start b at 0

    For each c in s, counting i from 1:
        If c equals "b":
            Set f at i to f at (i minus 1)
            Add 1 to b
        Otherwise:
            Set f at i to the lesser of (f at (i minus 1) plus 1) and b
    Return f at n`}},1800:{pseudocode:{javascript:`FUNCTION max ascending sum(nums)
    Set n to the length of nums
    Set res to the first entry of nums
    Set sum to the first entry of nums
    For i from 1 up to but excluding n:
        If the entry in nums at i is at most the entry just before position i in nums:
            Update res only if sum is larger
            Set sum to 0
        Add the entry in nums at i to sum
    Return the greater of res and sum`,python:`FUNCTION maxAscendingSum(nums)
    Set ans and t to 0

    For each v in nums, counting i from 0:
        If i equals 0 or v is greater than the entry before position i in nums:
            Add v to t
            Keep t as ans if it is larger than the current value
        Otherwise:
            Set t to v
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maxAscendingSum(nums) {
    const n = nums.length;
    let res = nums[0];
    let sum = nums[0];
    for (let i = 1; i < n; i++) {
        if (nums[i] <= nums[i - 1]) {
            res = Math.max(res, sum);
            sum = 0;
        }
        sum += nums[i];
    }
    return Math.max(res, sum);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3105:{pseudocode:{javascript:`FUNCTION longest monotonic subarray(nums)
    Set n to the length of nums
    Set ans to 1

    Set i to 1
    Set t1 to 1
    Set t2 to 1
    While i is less than n, increasing i by one after each pass:
        Set t1 to t1 plus 1 if the entry in nums at i is greater than the entry just before position i in nums, otherwise 1
        Set t2 to t2 plus 1 if the entry in nums at i is less than the entry just before position i in nums, otherwise 1
        Set ans to the maximum of ans, t1 and t2

    Return ans`,python:`FUNCTION longestMonotonicSubarray(nums)
    Set ans and t to 1

    For each x in the portion of nums starting at 1, counting i from 0:
        If nums at i is less than x:
            Add 1 to t
            Keep t as ans if it is larger than the current value
        Otherwise:
            Start t at 1
    Change t to 1

    For each x in the portion of nums starting at 1, counting i from 0:
        If nums at i is greater than x:
            Add 1 to t
            Keep t as ans if it is larger than the current value
        Otherwise:
            Change t to 1
    Return ans`}}};export{n as default};
