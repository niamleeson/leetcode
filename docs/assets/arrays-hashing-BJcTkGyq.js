const n={414:{pseudocode:{javascript:`FUNCTION third max(nums)
    Set first to negative infinity
    Set second to negative infinity
    Set third to negative infinity
    For each x in nums:
        If x equals first or x equals second or x equals third:
            Move to the next iteration
        If x is greater than first:
            Set third to second
            Set second to first
            Set first to x
        Otherwise if x is greater than second:
            Set third to second
            Set second to x
        Otherwise if x is greater than third:
            Set third to x
    Return first if third equals negative infinity, otherwise third`,python:`FUNCTION thirdMax(nums)
    Set m1, m2, and m3 to negative inf

    For each num in nums:
        If num is in a list containing m1, m2, and m3:
            Continue with the next iteration
        If num is greater than m1:
            Set m3 to m2, m2 to m1, and m1 to num together, using the old values
        Otherwise, if num is greater than m2:
            Set m3 to m2 and m2 to num together, using the old values
        Otherwise, if num is greater than m3:
            Set m3 to num
    If m3 differs from negative inf:
        Return m3
    Otherwise, return m1`},javascript:{language:"javascript",label:"JavaScript",code:`function thirdMax(nums) {
    let first = -Infinity, second = -Infinity, third = -Infinity;
    for (const x of nums) {
      if (x === first || x === second || x === third) continue;
      if (x > first) {
        third = second;
        second = first;
        first = x;
      } else if (x > second) {
        third = second;
        second = x;
      } else if (x > third) {
        third = x;
      }
    }
    return third === -Infinity ? first : third;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},453:{pseudocode:{javascript:`FUNCTION min moves(nums)
    Set mi to 1 shifted left by 30
    Set s to 0
    For each x in nums:
        Add x to s
        Update mi only if x is smaller
    Return s minus (mi times the length of nums)`,python:`FUNCTION minMoves(nums)
    Return the sum of nums minus (the smallest value in nums times the length of nums)`},javascript:{language:"javascript",label:"JavaScript",code:`function minMoves(nums) {
    let mi = 1 << 30;
    let s = 0;
    for (const x of nums) {
        s += x;
        mi = Math.min(mi, x);
    }
    return s - mi * nums.length;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},500:{pseudocode:{javascript:`FUNCTION find words(words)
    Set rows to a list containing “qwertyuiop”, “asdfghjkl” and “zxcvbnm”
    Return the entries of words that pass rule 1
        FUNCTION rule 1(word)
            Set letters to a list containing all entries of word converted to lowercase
            Return the result of some on rows with the rule taking row and returning the test succeeds for every entry letter in letters: row contains letter`,python:`FUNCTION findWords(words)
    Use a set of the distinct values in "qwertyuiop" as s1
    Use a set of the distinct values in "asdfghjkl" as s2
    Use a set of the distinct values in "zxcvbnm" as s3
    Collect the answers in an initially empty list called ans

    For each word in words:
        Use a set of the distinct values in word in lowercase as s
        If s is at most s1 or s is at most s2 or s is at most s3:
            Append word to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findWords(words) {
    const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    return words.filter(word => {
      const letters = [...word.toLowerCase()];
      return rows.some(row => letters.every(letter => row.includes(letter)));
    });
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},551:{pseudocode:{javascript:`FUNCTION check record(s)
    Return whether the first index of “A” in s, or negative one if absent equals the result of last index of on s with “A” and the first index of “LLL” in s, or negative one if absent equals negative 1`,python:`FUNCTION checkRecord(s)
    Return the number of occurrences of "A" in s is less than 2 and "LLL" is missing from s`},javascript:{language:"javascript",label:"JavaScript",code:`function checkRecord(s) {
    return s.indexOf('A') === s.lastIndexOf('A') && s.indexOf('LLL') === -1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},575:{pseudocode:{javascript:`FUNCTION distribute candies(candy type)
    Set s to a set initialized from candy type
    Return the smaller of the size of s and the length of candy type shifted right by 1`,python:`FUNCTION distributeCandies(candy type)
    Return the lesser of (the length of candy type shifted right by 1) and the number of distinct values in candy type`},javascript:{language:"javascript",label:"JavaScript",code:`function distributeCandies(candyType) {
    const s = new Set(candyType);
    return Math.min(s.size, candyType.length >> 1);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},594:{pseudocode:{javascript:`FUNCTION find lhs(nums)
    Set cnt to an empty dictionary
    For each x in nums:
        Count one more occurrence of x in cnt, starting at zero for a new key
    Set ans to 0
    For each x, c in the key and value pairs of cnt:
        Set y to the numeric value of x plus 1
        If the entry in cnt at y:
            Update ans only if c plus the entry in cnt at y is larger
    Return ans`,python:`FUNCTION findLHS(nums)
    Count each distinct value in nums and keep its frequency in cnt
    Return the result of calling max with a sequence of c plus cnt at (x plus 1), for each x and c in the key and value pairs in cnt, where cnt at (x plus 1) and default set to 0`},javascript:{language:"javascript",label:"JavaScript",code:`function findLHS(nums) {
    const cnt = {};
    for (const x of nums) {
        cnt[x] = (cnt[x] || 0) + 1;
    }
    let ans = 0;
    for (const [x, c] of Object.entries(cnt)) {
        const y = +x + 1;
        if (cnt[y]) {
            ans = Math.max(ans, c + cnt[y]);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},599:{pseudocode:{javascript:`FUNCTION find restaurant(list1, list2)
    Set d to a dictionary initialized from a list built in order: for each entry s at position i in list2, include a list containing s and i
    Set mi to infinity
    Start ans with no collected answers
    Apply rule 1 to each entry of list1
        FUNCTION rule 1(s, i)
            If d contains s:
                Set j to the value stored under s in d
                If (i plus j) is less than mi:
                    Set mi to i plus j
                    Set the length of ans to 0
                    Include s in ans
                Otherwise if (i plus j) equals mi:
                    Include s in ans
    Return ans`,python:`FUNCTION findRestaurant(list1, list2)
    Build a new map for d:
        For each s in list2, counting i from 0:
            Use s as the key and record i for it
    Collect the answers in an initially empty list called ans
    Set mi to inf

    For each s in list1, counting i from 0:
        If s is in d:
            Set j to the value recorded for s in d
            If i plus j is less than mi:
                Set mi to i plus j
                Set ans to a list containing s
            Otherwise, if i plus j equals mi:
                Append s to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findRestaurant(list1, list2) {
    const d = new Map(list2.map((s, i) => [s, i]));
    let mi = Infinity;
    const ans = [];
    list1.forEach((s, i) => {
        if (d.has(s)) {
            const j = d.get(s);
            if (i + j < mi) {
                mi = i + j;
                ans.length = 0;
                ans.push(s);
            }
            else if (i + j === mi) {
                ans.push(s);
            }
        }
    });
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},665:{pseudocode:{javascript:`FUNCTION check possibility(nums)
    FUNCTION is sorted(nums)
        For i from 0 up to but excluding the last index of nums:
            If the entry in nums at i is greater than the entry just after position i in nums:
                Return false
        Return true
    For i from 0 up to but excluding the last index of nums:
        Set a to the entry in nums at i
        Set b to the entry just after position i in nums
        If a is greater than b:
            Set the entry in nums at i to b
            If the is sorted check succeeds for nums:
                Return true
            Set the entry in nums at i to a
            Set the entry just after position i in nums to a
            Return the result of is sorted with nums
    Return true`,python:`FUNCTION checkPossibility(nums)
    FUNCTION is_sorted(nums)
        Return whether every value in a sequence of a is at most b, for each a and b in the result of calling pairwise with nums is true

    Use n for the number of entries in nums

    For i from 0 up to but excluding n minus 1:
        Set a to nums at i and b to the entry after position i in nums
        If a is greater than b:
            Set nums at i to b
            If the result of is_sorted with nums:
                Return true
            Set nums at i and the entry after position i in nums to a
            Return the result of is_sorted with nums
    Return true`},javascript:{language:"javascript",label:"JavaScript",code:`function checkPossibility(nums) {
    const isSorted = (nums) => {
        for (let i = 0; i < nums.length - 1; ++i) {
            if (nums[i] > nums[i + 1]) {
                return false;
            }
        }
        return true;
    };
    for (let i = 0; i < nums.length - 1; ++i) {
        const a = nums[i], b = nums[i + 1];
        if (a > b) {
            nums[i] = b;
            if (isSorted(nums)) {
                return true;
            }
            nums[i] = a;
            nums[i + 1] = a;
            return isSorted(nums);
        }
    }
    return true;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},696:{pseudocode:{javascript:`FUNCTION count binary substrings(s)
    Set n to the length of s
    Set ans to 0
    Set i to 0
    Set pre to 0
    While i is less than n:
        Set j to i plus 1
        While j is less than n and the entry in s at j equals the entry in s at i:
            Increase j by one
        Set cur to j minus i
        Add the smaller of pre and cur to ans
        Set pre to cur
        Set i to j
    Return ans`,python:`FUNCTION countBinarySubstrings(s)
    Use n for the number of entries in s
    Set ans and i to 0
    Start pre at 0

    While i is less than n:
        Set j to i plus 1

        While j is less than n and s at j equals s at i:
            Move j one position forward
        Set cur to j minus i
        Add the lesser of pre and cur to ans
        Set pre to cur
        Set i to j
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countBinarySubstrings(s) {
    const n = s.length;
    let ans = 0;
    let i = 0;
    let pre = 0;
    while (i < n) {
        let j = i + 1;
        while (j < n && s[j] === s[i]) {
            j++;
        }
        const cur = j - i;
        ans += Math.min(pre, cur);
        pre = cur;
        i = j;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},697:{pseudocode:{javascript:`FUNCTION find shortest sub array(nums)
    Start counts empty to track the counts for individual entries
    Set first to an empty dictionary
    Set degree to 0
    Set best to the length of nums
    Scan nums from first to last, using i as the index:
        Set x to the entry in nums at i
        If first does not contain x:
            Store i under x in first
        Set count to (the value stored under x in counts or zero if unset or empty) plus 1
        Store count under x in counts
        Set span to (i minus the value stored under x in first) plus 1
        If count is greater than degree:
            Set degree to count
            Set best to span
        Otherwise if count equals degree:
            Update best only if span is smaller
    Return the best result found so far`,python:`FUNCTION findShortestSubArray(nums)
    Count each distinct value in nums and keep its frequency in cnt
    Set degree to the entry for (0, 1) in the result of calling most_common on cnt with no arguments
    Set left to an empty map and right to an empty map

    For each v in nums, counting i from 0:
        If v is missing from left:
            Set left at v to i
        Set right at v to i
    Set ans to inf

    For each v in nums:
        If cnt at v equals degree:
            Set t to (right at v minus left at v) plus 1
            If ans is greater than t:
                Set ans to t
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findShortestSubArray(nums) {
    const counts = new Map(), first = new Map();
    let degree = 0, best = nums.length;
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      if (!first.has(x)) first.set(x, i);
      const count = (counts.get(x) || 0) + 1;
      counts.set(x, count);
      const span = i - first.get(x) + 1;
      if (count > degree) {
        degree = count;
        best = span;
      } else if (count === degree) {
        best = Math.min(best, span);
      }
    }
    return best;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},747:{pseudocode:{javascript:`FUNCTION dominant index(nums)
    Set k to 0
    Scan nums from first to last, using i as the index:
        If the entry in nums at i is greater than the entry in nums at k:
            Set k to i
    Scan nums from first to last, using i as the index:
        If i differs from k and the entry in nums at k is less than (the product of the entry in nums at i and 2):
            Return negative 1
    Return k`,python:`FUNCTION dominantIndex(nums)
    Unpack the result of calling nlargest with 2 and nums into x and y, in order
    If x is at least 2 times y:
        Return the first index of x in nums
    Otherwise, return negative 1`}},769:{pseudocode:{javascript:`FUNCTION max chunks to sorted(arr)
    Set n to the length of arr
    Set ans to 0
    Set mx to 0
    For i from 0 up to but excluding n:
        Update mx only if the entry in arr at i is larger
        If mx equals i:
            Increase ans by one
    Return ans`,python:`FUNCTION maxChunksToSorted(arr)
    Set mx and ans to 0

    For each v in arr, counting i from 0:
        Keep v as mx if it is larger than the current value
        If i equals mx:
            Add 1 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maxChunksToSorted(arr) {
    const n = arr.length;
    let ans = 0;
    let mx = 0;
    for (let i = 0; i < n; i++) {
        mx = Math.max(arr[i], mx);
        if (mx == i) {
            ans++;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},771:{pseudocode:{javascript:`FUNCTION num jewels in stones(jewels, stones)
    Set s to a set initialized from the characters of jewels
    Return the result of combining entries of the characters of stones using the rule taking prev and val and returning prev plus s contains val, starting with 0`,python:`FUNCTION numJewelsInStones(jewels, stones)
    Use a set of the distinct values in jewels as s
    Return the sum of a sequence of c is in s, for each c in stones`}},884:{pseudocode:{javascript:`FUNCTION uncommon from sentences(s1, s2)
    Set cnt to an empty dictionary
    For each s in a list containing all entries of s1 split at “ ” and all entries of s2 split at “ ”:
        Count one more occurrence of s in cnt, starting at zero for a new key
    Start ans with no collected answers
    For each s, v in the key and value pairs of cnt:
        If v equals 1:
            Include s in ans
    Return ans`,python:`FUNCTION uncommonFromSentences(s1, s2)
    Set cnt to the frequency of each value in s1 split into words at whitespace plus the frequency of each value in s2 split into words at whitespace
    Build a new list for the answer:
        For each s and v in the key and value pairs in cnt:
            If v equals 1:
                Append s to the new list
    Return the completed list`}},930:{pseudocode:{javascript:`FUNCTION num subarrays with sum(nums, goal)
    Set cnt to a list with the length of nums plus 1 slots filled with 0
    Set the first entry of cnt to 1
    Set ans to 0
    Set s to 0
    For each v in nums:
        Add v to s
        If s is at least goal:
            Add the entry in cnt at (s minus goal) to ans
        Increase the entry in cnt at s by one
    Return ans`,python:`FUNCTION numSubarraysWithSum(nums, goal)
    Count each distinct value in a map with 0 mapped to 1 and keep its frequency in cnt
    Set ans and s to 0

    For each v in nums:
        Add v to s
        Add cnt at (s minus goal) to ans
        Add 1 to cnt at s
    Return ans`}},941:{pseudocode:{javascript:`FUNCTION valid mountain array(arr)
    Set n to the length of arr
    If n is less than 3:
        Return false
    Assign simultaneously: i receives 0, j receives n minus 1
    While (i plus 1) is less than (n minus 1) and the entry in arr at i is less than the entry just after position i in arr:
        Increase i by one
    While (j minus 1) is greater than 0 and the entry in arr at j is less than the entry just before position j in arr:
        Decrease j by one
    Return whether i equals j`,python:`FUNCTION validMountainArray(arr)
    Use n for the number of entries in arr
    If n is less than 3:
        Return false
    Set i to 0 and j to n minus 1

    While i plus 1 is less than n minus 1 and arr at i is less than the entry after position i in arr:
        Move i one position forward

    While j minus 1 is greater than 0 and the entry before position j in arr is greater than arr at j:
        Move j one position back
    Return i equals j`},javascript:{language:"javascript",label:"JavaScript",code:`function validMountainArray(arr) {
    const n = arr.length;
    if (n < 3) {
        return false;
    }
    let [i, j] = [0, n - 1];
    while (i + 1 < n - 1 && arr[i] < arr[i + 1]) {
        i++;
    }
    while (j - 1 > 0 && arr[j] < arr[j - 1]) {
        j--;
    }
    return i === j;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},961:{pseudocode:{javascript:`FUNCTION repeated ntimes(nums)
    Set s to an empty set
    For each x in nums:
        If s contains x:
            Return x
        Add x to s`,python:`FUNCTION repeatedNTimes(nums)
    Start s as an empty set

    For each x in nums:
        If x is in s:
            Return x
        Add x to s`}},1282:{pseudocode:{javascript:`FUNCTION group the people(group sizes)
    Set n to the length of group sizes
    Set g to a list built from a record with length set to n plus 1 using the rule returning an empty list
    Scan group sizes from first to last, using i as the index:
        Set size to the entry in group sizes at i
        Append i to the entry in g at size
    Start ans with no collected answers
    For i from 1 up through n:
        Set group to an empty list
        Set j to 0
        While j is less than the length of the entry in g at i, setting j to j plus i after each pass:
            Append all entries of the portion of the entry in g at i from j up to but excluding j plus i to group
            Include a list containing all entries of group in ans
            Set the length of group to 0
    Return ans`,python:`FUNCTION groupThePeople(group sizes)
    Set g to a map that initializes each missing key to an empty list

    For each v in group sizes, counting i from 0:
        Append i to the value recorded for v in g
    Build a new list for the answer:
        For each i and v in the key and value pairs in g:
            For j from 0 toward the length of v (exclusive), stepping by i:
                Append the portion of v starting at j stopping before j plus i to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function groupThePeople(groupSizes) {
    const n = groupSizes.length;
    const g = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < groupSizes.length; i++) {
        const size = groupSizes[i];
        g[size].push(i);
    }
    const ans = [];
    for (let i = 1; i <= n; i++) {
        const group = [];
        for (let j = 0; j < g[i].length; j += i) {
            group.push(...g[i].slice(j, j + i));
            ans.push([...group]);
            group.length = 0;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1287:{pseudocode:{javascript:`FUNCTION find special integer(arr)
    Set n to the length of arr
    Set i to 0
    Repeat, increasing i by one after each pass:
        If the entry in arr at i equals the entry in arr at (i plus (n shifted right by 2)):
            Return the entry in arr at i`,python:`FUNCTION findSpecialInteger(arr)
    Use n for the number of entries in arr

    For each x in arr, counting i from 0:
        If x equals arr at (i plus (n shifted right by 2)):
            Return x`}},1299:{pseudocode:{javascript:`FUNCTION replace elements(arr)
    Set i to the last index of arr
    Set mx to negative 1
    While the bitwise complement of i, decreasing i by one after each pass:
        Set x to the entry in arr at i
        Set the entry in arr at i to mx
        Update mx only if x is larger
    Return arr`,python:`FUNCTION replaceElements(arr)
    Set mx to negative 1

    For each i in each index of arr, from first to last in reverse order:
        Set x to arr at i
        Set arr at i to mx
        Keep x as mx if it is larger than the current value
    Return arr`},javascript:{language:"javascript",label:"JavaScript",code:`function replaceElements(arr) {
    for (let i = arr.length - 1, mx = -1; ~i; --i) {
        const x = arr[i];
        arr[i] = mx;
        mx = Math.max(mx, x);
    }
    return arr;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1313:{pseudocode:{javascript:`FUNCTION decompress rlelist(nums)
    Start ans with no collected answers
    Set i to 0
    While i is less than the length of nums, setting i to i plus 2 after each pass:
        For j from 0 up to but excluding the entry in nums at i:
            Include the entry just after position i in nums in ans
    Return ans`,python:`FUNCTION decompressRLElist(nums)
    Build a new list for the answer:
        For i from 0 toward the length of nums (exclusive), stepping by 2:
            Repeat nums at i times:
                Append the entry after position i in nums to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function decompressRLElist(nums) {
    const ans = [];
    for (let i = 0; i < nums.length; i += 2) {
        for (let j = 0; j < nums[i]; j++) {
            ans.push(nums[i + 1]);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1346:{pseudocode:{javascript:`FUNCTION check if exist(arr)
    Set s to an empty set
    For each x in arr:
        If s contains x times 2 or (x is divisible by 2 and s contains (x divided by 2) bitwise OR 0):
            Return true
        Add x to s
    Return false`,python:`FUNCTION checkIfExist(arr)
    Start s as an empty set

    For each x in arr:
        If x times 2 is in s or (x is divisible by 2 and x divided by 2, rounded down is in s):
            Return true
        Add x to s
    Return false`},javascript:{language:"javascript",label:"JavaScript",code:`function checkIfExist(arr) {
    const s = new Set();
    for (const x of arr) {
        if (s.has(x * 2) || (x % 2 === 0 && s.has((x / 2) | 0))) {
            return true;
        }
        s.add(x);
    }
    return false;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1389:{pseudocode:{javascript:`FUNCTION create target array(nums, index)
    Start ans with no collected answers
    Scan nums from first to last, using i as the index:
        The items removed from ans, starting at the entry in index at i, removing 0 entries and inserting the entry in nums at i
    Return ans`,python:`FUNCTION createTargetArray(nums, index)
    Start target as an empty list

    For each x and i in the corresponding entries of nums and index in parallel:
        Insert x at index i in target
    Return target`},javascript:{language:"javascript",label:"JavaScript",code:`function createTargetArray(nums, index) {
    const ans = [];
    for (let i = 0; i < nums.length; i++) {
        ans.splice(index[i], 0, nums[i]);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1413:{pseudocode:{javascript:`FUNCTION min start value(nums)
    Set sum to 0
    Set min to infinity
    For each num in nums:
        Add num to sum
        Update min only if sum is smaller
    Return the greater of 1 and 1 minus min`,python:`FUNCTION minStartValue(nums)
    Set s to 0 and t to inf

    For each num in nums:
        Add num to s
        Keep s as t if it is smaller than the current value
    Return the greater of 1 and (1 minus t)`},javascript:{language:"javascript",label:"JavaScript",code:`function minStartValue(nums) {
    let sum = 0;
    let min = Infinity;
    for (const num of nums) {
        sum += num;
        min = Math.min(min, sum);
    }
    return Math.max(1, 1 - min);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1422:{pseudocode:{javascript:`FUNCTION choose the best split
    Start with all the ones on the right and no zeros on the left
    Move one character at a time across the split, always leaving a nonempty right part
        Count a zero that moved left or remove a one that left the right
        Keep the largest combined score seen at a legal split
    Return that best score`,python:`FUNCTION choose the best split
    Start with all the ones on the right and no zeros on the left
    Move one character at a time across the split, always leaving a nonempty right part
        Count a zero that moved left or remove a one that left the right
        Keep the largest combined score seen at a legal split
    Return that best score`},javascript:{language:"javascript",label:"JavaScript",code:`function maxScore(s) {
    let [l, r] = [0, 0];
    for (const c of s) {
        r += c === '1' ? 1 : 0;
    }
    let ans = 0;
    for (let i = 0; i < s.length - 1; ++i) {
        if (s[i] === '0') {
            ++l;
        }
        else {
            --r;
        }
        ans = Math.max(ans, l + r);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1436:{pseudocode:{javascript:`FUNCTION dest city(paths)
    Set s to a set initialized from a list built in order: for each group of a, _ in paths, include a
    Return the entry in (the result of find on paths with the rule taking _, b and returning s does not contain b) at 1`,python:`FUNCTION destCity(paths)
    Build a new set for s:
        For each a and an unused value in paths:
            Include a once among the distinct results
    Return the next value from a sequence of b, for each an unused value and b in paths, where b is missing from s`}},1481:{pseudocode:{javascript:`FUNCTION find least num of unique ints(arr, k)
    Set cnt to an empty dictionary
    For each x in arr:
        Count one more occurrence of x in cnt, starting at zero for a new key
    Keep a copy of the values of cnt sorted from smallest to largest as nums
    Scan nums from first to last, using i as the index:
        Subtract the entry in nums at i from k
        If k is less than 0:
            Return the length of nums minus i
    Return 0`,python:`FUNCTION findLeastNumOfUniqueInts(arr, k)
    Count each distinct value in arr and keep its frequency in cnt

    For each v in a sorted copy of the values in cnt in ascending order, counting i from 0:
        Subtract v from k
        If k is negative:
            Return the length of cnt minus i
    Return 0`},javascript:{language:"javascript",label:"JavaScript",code:`function findLeastNumOfUniqueInts(arr, k) {
    const cnt = new Map();
    for (const x of arr) {
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const nums = [...cnt.values()].sort((a, b) => a - b);
    for (let i = 0; i < nums.length; ++i) {
        k -= nums[i];
        if (k < 0) {
            return nums.length - i;
        }
    }
    return 0;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1524:{pseudocode:{javascript:`FUNCTION num of subarrays(arr)
    Set ans to 0
    Set s to 0
    Set cnt to a list containing 1 and 0
    Set mod to 1000000000 plus 7
    For each x in arr:
        Add x to s
        Set ans to the remainder of (ans plus the entry in cnt at ((s bitwise AND 1) bitwise XOR 1)) divided by mod
        Increase the entry in cnt at (s bitwise AND 1) by one
    Return ans`,python:`FUNCTION numOfSubarrays(arr)
    Set mod to (10 raised to the power of 9) plus 7
    Set cnt to a list containing 1 and 0
    Set ans and s to 0

    For each x in arr:
        Add x to s
        Set ans to the remainder when (ans plus cnt at ((the last binary digit of s) bitwise XOR 1)) is divided by mod
        Add 1 to cnt at (the last binary digit of s)
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function numOfSubarrays(arr) {
    let ans = 0;
    let s = 0;
    const cnt = [1, 0];
    const mod = 1e9 + 7;
    for (const x of arr) {
        s += x;
        ans = (ans + cnt[(s & 1) ^ 1]) % mod;
        cnt[s & 1]++;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1550:{pseudocode:{javascript:`FUNCTION three consecutive odds(arr)
    Set cnt to 0
    For each x in arr:
        If x bitwise AND 1:
            If the value of cnt after increasing it by one equals 3:
                Return true
        Otherwise:
            Set cnt to 0
    Return false`,python:`FUNCTION threeConsecutiveOdds(arr)
    Start cnt at 0

    For each x in arr:
        If the last binary digit of x:
            Add 1 to cnt
            If cnt equals 3:
                Return true
        Otherwise:
            Change cnt to 0
    Return false`},javascript:{language:"javascript",label:"JavaScript",code:`function threeConsecutiveOdds(arr) {
    let cnt = 0;
    for (const x of arr) {
        if (x & 1) {
            if (++cnt == 3) {
                return true;
            }
        }
        else {
            cnt = 0;
        }
    }
    return false;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1570:{pseudocode:{javascript:`CLASS SparseVector
    FUNCTION constructor(nums)
        Set this object’s d to an empty dictionary
        Scan nums from first to last, using i as the index:
            If the entry in nums at i differs from 0:
                Store the entry in nums at i under i in this object’s d

    Return the dotProduct of two sparse vectors
    FUNCTION dot product(vec)
        Set a to this object’s d
        Set b to vec’s d
        If the size of a is greater than the size of b:
            Swap a and b
        Set ans to 0
        For each i, x in a:
            If b contains i:
                Add x times the value stored under i in b to ans
        Return ans`,python:`CLASS SparseVector
    FUNCTION Initialize the object(nums)
        Build a new map for this object’s d:
            For each v in nums, counting i from 0:
                If v:
                    Use i as the key and record v for it

    FUNCTION dotProduct(vec)
        Set a to this object’s d and b to vec’s d
        If the length of b is less than the length of a:
            Swap a and b
        Return the sum of a sequence of v times the value for i in b (use 0 if missing), for each i and v in the key and value pairs in a`},javascript:{language:"javascript",label:"JavaScript",code:`class SparseVector {
    constructor(nums) {
        this.d = new Map();
        for (let i = 0; i < nums.length; ++i) {
            if (nums[i] != 0) {
                this.d.set(i, nums[i]);
            }
        }
    }
    // Return the dotProduct of two sparse vectors
    dotProduct(vec) {
        let a = this.d;
        let b = vec.d;
        if (a.size > b.size) {
            [a, b] = [b, a];
        }
        let ans = 0;
        for (const [i, x] of a) {
            if (b.has(i)) {
                ans += x * b.get(i);
            }
        }
        return ans;
    }
}
/**
 * Your SparseVector object will be instantiated and called as such:
 * var v1 = new SparseVector(nums1)
 * var v2 = new SparseVector(nums1)
 * var ans = v1.dotProduct(v2)
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1590:{pseudocode:{javascript:`FUNCTION min subarray(nums, p)
    Set k to 0
    For each x in nums:
        Set k to the remainder of (k plus x) divided by p
    If k equals 0:
        Return 0
    Set last to an empty dictionary
    Store negative 1 under 0 in last
    Set n to the length of nums
    Set ans to n
    Set cur to 0
    For i from 0 up to but excluding n:
        Set cur to the remainder of (cur plus the entry in nums at i) divided by p
        Set target to the remainder of ((cur minus k) plus p) divided by p
        If last contains target:
            Set j to the value stored under target in last
            Update ans only if i minus j is smaller
        Store i under cur in last
    Return negative 1 if ans equals n, otherwise ans`,python:`FUNCTION minSubarray(nums, p)
    Set k to the remainder when the sum of nums is divided by p
    If k equals 0:
        Return 0
    Set last to a map with 0 mapped to negative 1
    Start cur at 0
    Use ans for the number of entries in nums

    For each x in nums, counting i from 0:
        Set cur to the remainder when (cur plus x) is divided by p
        Set target to the remainder when ((cur minus k) plus p) is divided by p
        If target is in last:
            Keep i minus the value recorded for target in last as ans if it is smaller than the current value
        Set the value recorded for cur in last to i
    If ans equals the length of nums:
        Return negative 1
    Otherwise, return ans`}},1636:{pseudocode:{javascript:`FUNCTION frequency sort(nums)
    Set m to an empty dictionary
    Scan nums from first to last, using i as the index:
        Count one more occurrence of the entry in nums at i in m, starting at zero for a new key
    Sort nums in place using the rule taking a and b and returning the difference between the value stored under a in m and the value stored under b in m if the value stored under a in m differs from the value stored under b in m, otherwise b minus a
    Return nums`,python:`FUNCTION frequencySort(nums)
    Count each distinct value in nums and keep its frequency in cnt
    Return a sorted copy of nums in ascending order, ordering each x by a tuple containing cnt at x and negative x`}},1684:{pseudocode:{javascript:`FUNCTION count consistent strings(allowed, words)
    Set set to a set initialized from a list containing all entries of allowed
    Set n to the length of words
    Set ans to n
    For each word in words:
        For each c in word:
            If set does not contain c:
                Decrease ans by one
                Stop this loop
    Return ans`,python:`FUNCTION countConsistentStrings(allowed, words)
    Use a set of the distinct values in allowed as s
    Return the sum of a sequence of whether every value in a sequence of c is in s, for each c in w is true, for each w in words`},javascript:{language:"javascript",label:"JavaScript",code:`function countConsistentStrings(allowed, words) {
    const set = new Set([...allowed]);
    const n = words.length;
    let ans = n;
    for (const word of words) {
        for (const c of word) {
            if (!set.has(c)) {
                ans--;
                break;
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1732:{pseudocode:{javascript:`FUNCTION largest altitude(gain)
    Set ans to 0
    Set h to 0
    For each v in gain:
        Add v to h
        Update ans only if h is larger
    Return ans`,python:`FUNCTION largestAltitude(gain)
    Return the largest value in the result of calling accumulate with gain and initial set to 0`}},1748:{pseudocode:{javascript:`FUNCTION sum of unique(nums)
    Set cnt to a list with 101 slots filled with 0
    For each x in nums:
        Increase the entry in cnt at x by one
    Set ans to 0
    For x from 0 up to but excluding 101:
        If the entry in cnt at x equals 1:
            Add x to ans
    Return ans`,python:`FUNCTION sumOfUnique(nums)
    Count each distinct value in nums and keep its frequency in cnt
    Return the sum of a sequence of x, for each x and v in the key and value pairs in cnt, where v equals 1`},javascript:{language:"javascript",label:"JavaScript",code:`function sumOfUnique(nums) {
    const cnt = new Array(101).fill(0);
    for (const x of nums) {
        ++cnt[x];
    }
    let ans = 0;
    for (let x = 0; x < 101; ++x) {
        if (cnt[x] == 1) {
            ans += x;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1752:{pseudocode:{javascript:`FUNCTION check(nums)
    Set n to the length of nums
    Return whether the result of combining entries of nums using the rule taking cnt, x and i and returning cnt plus (1 if x is greater than the entry in nums at (the remainder of (i plus 1) divided by n), otherwise 0), starting with 0 is at most 1`,python:`FUNCTION check(nums)
    Return the sum of a sequence of the entry before position i in nums is greater than x, for each x in nums, counting i from 0 is at most 1`},javascript:{language:"javascript",label:"JavaScript",code:`function check(nums) {
    const n = nums.length;
    return nums.reduce((cnt, x, i) => cnt + (x > nums[(i + 1) % n] ? 1 : 0), 0) <= 1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1762:{pseudocode:{javascript:`FUNCTION find buildings(heights)
    Start ans with no collected answers
    Set mx to 0
    Set i to the last index of heights
    While the bitwise complement of i, decreasing i by one after each pass:
        If the entry in heights at i is greater than mx:
            Include i in ans
            Set mx to the entry in heights at i
    Return ans reversed in place`,python:`FUNCTION findBuildings(heights)
    Collect the answers in an initially empty list called ans
    Start mx at 0

    For i from the last index of heights down through 0:
        If heights at i is greater than mx:
            Append i to ans
            Set mx to heights at i
    Return ans in reverse order`}},1769:{pseudocode:{javascript:`FUNCTION min operations(boxes)
    Set n to the length of boxes
    Set left to a list with n slots filled with 0
    Set right to a list with n slots filled with 0
    Set i to 1
    Set count to 0
    While i is less than n, increasing i by one after each pass:
        If the entry just before position i in boxes equals “1”:
            Increase count by one
        Set the entry in left at i to the sum of the entry just before position i in left and count
    Set i to n minus 2
    Set count to 0
    While i is at least 0, decreasing i by one after each pass:
        If the entry just after position i in boxes equals “1”:
            Increase count by one
        Set the entry in right at i to the sum of the entry just after position i in right and count
    Return a list built in order: for each entry v at position i in left, include v plus the entry in right at i`,python:`FUNCTION minOperations(boxes)
    Use n for the number of entries in boxes
    Prepare left with n slots, each initially holding 0
    Prepare right with n slots, each initially holding 0
    Start cnt at 0

    For i from 1 up to but excluding n:
        If the entry before position i in boxes equals "1":
            Add 1 to cnt
        Set left at i to left at (i minus 1) plus cnt
    Change cnt to 0

    For i from n minus 2 down through 0:
        If the entry after position i in boxes equals "1":
            Add 1 to cnt
        Set right at i to right at (i plus 1) plus cnt
    Build a new list for the answer:
        For each a and b in the corresponding entries of left and right in parallel:
            Append a plus b to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function minOperations(boxes) {
    const n = boxes.length;
    const left = new Array(n).fill(0);
    const right = new Array(n).fill(0);
    for (let i = 1, count = 0; i < n; i++) {
        if (boxes[i - 1] == '1') {
            count++;
        }
        left[i] = left[i - 1] + count;
    }
    for (let i = n - 2, count = 0; i >= 0; i--) {
        if (boxes[i + 1] == '1') {
            count++;
        }
        right[i] = right[i + 1] + count;
    }
    return left.map((v, i) => v + right[i]);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1791:{pseudocode:{javascript:`FUNCTION find center(edges)
    Unpack the first entry of edges into a, b, in order
    Unpack the entry in edges at 1 into c, d, in order
    Return a if a equals c or a equals d, otherwise b`,python:`FUNCTION findCenter(edges)
    If the entry for (0, 0) in edges is in edges at 1:
        Return the entry for (0, 0) in edges
    Otherwise, return the entry for (0, 1) in edges`}},1832:{pseudocode:{javascript:`FUNCTION check if pangram(sentence)
    Set vis to a list with 26 slots filled with false
    For each c in sentence:
        Set the entry in vis at (the difference between the character code at index 0 in c and the character code at index 0 in “a”) to true
    Return whether the test succeeds for every entry v in vis: v`,python:`FUNCTION checkIfPangram(sentence)
    Return the number of distinct values in sentence equals 26`},javascript:{language:"javascript",label:"JavaScript",code:`function checkIfPangram(sentence) {
    const vis = new Array(26).fill(false);
    for (const c of sentence) {
        vis[c.charCodeAt(0) - 'a'.charCodeAt(0)] = true;
    }
    return vis.every(v => v);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1930:{pseudocode:{javascript:`FUNCTION count palindromic subsequence(s)
    Set ans to 0
    Set a to the character code at index 0 in “a”
    For ch from 0 up to but excluding 26:
        Set c to the character represented by code ch plus a
        Set l to the first index of c in s, or negative one if absent
        Set r to the result of last index of on s with c
        Set mask to 0
        For i from l plus 1 up to but excluding r:
            Set j to the difference between the character code at index i in s and a
            If ((mask shifted right by j) bitwise AND 1) bitwise XOR 1:
                Set mask to mask bitwise OR (1 shifted left by j)
                Increase ans by one
    Return ans`,python:`FUNCTION countPalindromicSubsequence(s)
    Start ans at 0

    For each c in ascii lowercase:
        Set l to the result of calling find on s with c and r to the result of calling rfind on s with c
        If r minus l is greater than 1:
            Add the number of distinct values in the portion of s starting at l plus 1 stopping before r to ans
    Return ans`}},1935:{pseudocode:{javascript:`FUNCTION can be typed words(text, broken letters)
    Set s to a list with 26 slots filled with false
    For each c in broken letters:
        Set the entry in s at (the difference between the character code at index 0 in c and the character code at index 0 in “a”) to true
    Set ans to 0
    For each w in text split at “ ”:
        For each c in w:
            If the entry in s at (the difference between the character code at index 0 in c and the character code at index 0 in “a”):
                Decrease ans by one
                Stop this loop
        Increase ans by one
    Return ans`,python:`FUNCTION canBeTypedWords(text, broken letters)
    Use a set of the distinct values in broken letters as s
    Return the sum of a sequence of whether every value in a sequence of c is missing from s, for each c in w is true, for each w in text split into words at whitespace`},javascript:{language:"javascript",label:"JavaScript",code:`function canBeTypedWords(text, brokenLetters) {
    const s = Array(26).fill(false);
    for (const c of brokenLetters) {
        s[c.charCodeAt(0) - 'a'.charCodeAt(0)] = true;
    }
    let ans = 0;
    for (const w of text.split(' ')) {
        for (const c of w) {
            if (s[c.charCodeAt(0) - 'a'.charCodeAt(0)]) {
                --ans;
                break;
            }
        }
        ++ans;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1957:{pseudocode:{javascript:`FUNCTION make fancy string(s)
    Start ans with no collected answers
    Scan s from first to last, using i as the index:
        If the entry in s at i differs from the entry just before position i in s or the entry in s at i differs from the entry in s at (i minus 2):
            Include the entry in s at i in ans
    Return ans joined without a separator`,python:`FUNCTION makeFancyString(s)
    Collect the answers in an initially empty list called ans

    For each c in s, counting i from 0:
        If i is less than 2 or c differs from the entry before position i in s or c differs from s at (i minus 2):
            Append c to ans
    Return ans joined into text using empty text as the separator`}},1979:{pseudocode:{javascript:`FUNCTION find gcd(nums)
    Set min to the minimum of all entries of nums
    Set max to the maximum of all entries of nums
    Return the result of gcd with min and max
FUNCTION gcd(a, b)
    If b equals 0:
        Return a
    Return the result of gcd with b and the remainder of a divided by b`,python:`FUNCTION findGCD(nums)
    Return the result of calling gcd with the largest value in nums and the smallest value in nums`},javascript:{language:"javascript",label:"JavaScript",code:`function findGCD(nums) {
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    return gcd(min, max);
}
function gcd(a, b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2016:{pseudocode:{javascript:`FUNCTION maximum difference(nums)
    Assign simultaneously: ans receives negative 1, mi receives infinity
    For each x in nums:
        If x is greater than mi:
            Update ans only if x minus mi is larger
        Otherwise:
            Set mi to x
    Return ans`,python:`FUNCTION maximumDifference(nums)
    Set mi to inf
    Set ans to negative 1

    For each x in nums:
        If x is greater than mi:
            Keep x minus mi as ans if it is larger than the current value
        Otherwise:
            Set mi to x
    Return ans`}},2053:{pseudocode:{javascript:`FUNCTION kth distinct(arr, k)
    Set cnt to an empty dictionary
    For each s in arr:
        Count one more occurrence of s in cnt, starting at zero for a new key
    For each s in arr:
        If the value stored under s in cnt equals 1 and the value of k after decreasing it by one equals 0:
            Return s
    Return an empty string`,python:`FUNCTION kthDistinct(arr, k)
    Count each distinct value in arr and keep its frequency in cnt

    For each s in arr:
        If cnt at s equals 1:
            Subtract 1 from k
            If k equals 0:
                Return s
    Return empty text`}},2131:{pseudocode:{javascript:`FUNCTION longest palindrome(words)
    Set cnt to an empty dictionary
    For each w in words:
        Count one more occurrence of w in cnt, starting at zero for a new key
    Assign simultaneously: ans receives 0, x receives 0
    For each k, v in the key and value pairs of cnt:
        If the first entry of k equals the entry in k at 1:
            Add v bitwise AND 1 to x
            Add (the product of v divided by 2 rounded down and 2) times 2 to ans
        Otherwise:
            Add the product of the smaller of v and the value stored under the sum of the entry in k at 1 and the first entry of k in cnt or zero if unset or empty and 2 to ans
    Add 2 if x, otherwise 0 to ans
    Return ans`,python:`FUNCTION longestPalindrome(words)
    Count each distinct value in words and keep its frequency in cnt
    Set ans and x to 0

    For each k and v in the key and value pairs in cnt:
        If k at 0 equals k at 1:
            Add the last binary digit of v to x
            Add ((v divided by 2, rounded down) times 2) times 2 to ans
        Otherwise:
            Add the lesser of v and cnt at k in reverse order times 2 to ans
    Add 2 if x, otherwise 0 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function longestPalindrome(words) {
    const cnt = new Map();
    for (const w of words)
        cnt.set(w, (cnt.get(w) || 0) + 1);
    let [ans, x] = [0, 0];
    for (const [k, v] of cnt.entries()) {
        if (k[0] === k[1]) {
            x += v & 1;
            ans += Math.floor(v / 2) * 2 * 2;
        }
        else {
            ans += Math.min(v, cnt.get(k[1] + k[0]) || 0) * 2;
        }
    }
    ans += x ? 2 : 0;
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2154:{pseudocode:{javascript:`FUNCTION find final value(nums, original)
    Set s to a set initialized from a list containing all entries of nums
    While s contains original:
        Set original to original shifted left by 1
    Return original`,python:`FUNCTION findFinalValue(nums, original)
    Use a set of the distinct values in nums as s

    While original is in s:
        Set original to original shifted left by 1
    Return original`},javascript:{language:"javascript",label:"JavaScript",code:`function findFinalValue(nums, original) {
    const s = new Set([...nums]);
    while (s.has(original)) {
        original <<= 1;
    }
    return original;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2206:{pseudocode:{javascript:`FUNCTION divide array(nums)
    Set cnt to a list with 501 slots filled with 0

    For each x in nums:
        Increase the entry in cnt at x by one

    For each x in cnt:
        If x bitwise AND 1:
            Return false

    Return true`,python:`FUNCTION divideArray(nums)
    Count each distinct value in nums and keep its frequency in cnt
    Return whether every value in a sequence of v is divisible by 2, for each v in the values in cnt is true`}},2221:{pseudocode:{javascript:`FUNCTION triangular sum(nums)
    Set k to the last index of nums
    While k, decreasing k by one after each pass:
        For i from 0 up to but excluding k:
            Set the entry in nums at i to the remainder of (the sum of the entry in nums at i and the entry just after position i in nums) divided by 10
    Return the first entry of nums`,python:`FUNCTION triangularSum(nums)
    For k from the last index of nums down to but excluding 0:
        For i from 0 up to but excluding k:
            Set nums at i to the remainder when (nums at i plus the entry after position i in nums) is divided by 10
    Return the first entry in nums`},javascript:{language:"javascript",label:"JavaScript",code:`function triangularSum(nums) {
    for (let k = nums.length - 1; k; --k) {
        for (let i = 0; i < k; ++i) {
            nums[i] = (nums[i] + nums[i + 1]) % 10;
        }
    }
    return nums[0];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2225:{pseudocode:{javascript:`FUNCTION find winners(matches)
    Set cnt to an empty dictionary
    For each winner, loser in matches:
        If cnt does not contain winner:
            Store 0 under winner in cnt
        Count one more occurrence of loser in cnt, starting at zero for a new key
    Set ans to a list containing an empty list and an empty list
    For each x, v in cnt:
        If v is less than 2:
            Append x to the entry in ans at v
    Sort the first entry of ans in place from smallest to largest
    Sort the entry in ans at 1 in place from smallest to largest
    Return ans`,python:`FUNCTION findWinners(matches)
    Set cnt to an empty frequency map

    For each winner and loser in matches:
        If winner is missing from cnt:
            Set cnt at winner to 0
        Add 1 to cnt at loser
    Set ans to a list containing an empty list and an empty list

    For each x and v in a sorted copy of the key and value pairs in cnt in ascending order:
        If v is less than 2:
            Append x to ans at v
    Return ans`}},2270:{pseudocode:{javascript:`FUNCTION ways to split array(nums)
    Set s to the result of combining entries of nums using the rule taking acc and cur and returning acc plus cur, starting with 0
    Assign simultaneously: ans receives 0, t receives 0
    For each x in the portion of nums from 0 up to but excluding negative 1:
        Add x to t
        If t is at least (s minus t):
            Increase ans by one
    Return ans`,python:`FUNCTION waysToSplitArray(nums)
    Use the sum of nums as s
    Set ans and t to 0

    For each x in the portion of nums stopping before negative 1:
        Add x to t
        Add t is at least s minus t to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function waysToSplitArray(nums) {
    const s = nums.reduce((acc, cur) => acc + cur, 0);
    let [ans, t] = [0, 0];
    for (const x of nums.slice(0, -1)) {
        t += x;
        if (t >= s - t) {
            ++ans;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2405:{pseudocode:{javascript:`FUNCTION partition string(s)
    Assign simultaneously: ans receives 1, mask receives 0
    For each c in s:
        Set x to the difference between the character code at index 0 in c and 97
        If (mask shifted right by x) bitwise AND 1:
            Increase ans by one
            Set mask to 0
        Set mask to mask bitwise OR (1 shifted left by x)
    Return ans`,python:`FUNCTION partitionString(s)
    Set ans to 1 and mask to 0

    For each x in the results of applying a function taking c and returning the character code of c minus the character code of "a" to each value in s:
        If the last binary digit of mask shifted right by x:
            Add 1 to ans
            Start mask at 0
        Set mask to mask bitwise OR (1 shifted left by x)
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function partitionString(s) {
    let [ans, mask] = [1, 0];
    for (const c of s) {
        const x = c.charCodeAt(0) - 97;
        if ((mask >> x) & 1) {
            ++ans;
            mask = 0;
        }
        mask |= 1 << x;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2419:{pseudocode:{javascript:`FUNCTION longest subarray(nums)
    Set mx to the maximum of all entries of nums
    Assign simultaneously: ans receives 0, cnt receives 0
    For each x in nums:
        If x equals mx:
            Update ans only if the value of cnt after increasing it by one is larger
        Otherwise:
            Set cnt to 0
    Return ans`,python:`FUNCTION longestSubarray(nums)
    Set mx to the largest value in nums
    Set ans and cnt to 0

    For each x in nums:
        If x equals mx:
            Add 1 to cnt
            Keep cnt as ans if it is larger than the current value
        Otherwise:
            Start cnt at 0
    Return ans`}},2460:{pseudocode:{javascript:`FUNCTION apply operations(nums)
    Set n to the length of nums
    For i from 0 up to but excluding n minus 1:
        If the entry in nums at i equals the entry just after position i in nums:
            Set the entry in nums at i to the entry in nums at i shifted left by 1
            Set the entry just after position i in nums to 0
    Set ans to a list with n slots filled with 0
    Set i to 0
    For each x in nums:
        If x differs from 0:
            Set the entry in ans at (the value of i before increasing it by one) to x
    Return ans`,python:`FUNCTION applyOperations(nums)
    Use n for the number of entries in nums

    For i from 0 up to but excluding n minus 1:
        If nums at i equals the entry after position i in nums:
            Set nums at i to nums at i shifted left by 1
            Set the entry after position i in nums to 0
    Prepare ans with n slots, each initially holding 0
    Start i at 0

    For each x in nums:
        If x:
            Set ans at i to x
            Move i one position forward
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function applyOperations(nums) {
    const n = nums.length;
    for (let i = 0; i < n - 1; ++i) {
        if (nums[i] === nums[i + 1]) {
            nums[i] <<= 1;
            nums[i + 1] = 0;
        }
    }
    const ans = Array(n).fill(0);
    let i = 0;
    for (const x of nums) {
        if (x !== 0) {
            ans[i++] = x;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2483:{pseudocode:{javascript:`FUNCTION best closing time(customers)
    Set ans to 0
    Set cost to 0
    For each ch in customers:
        If ch equals “Y”:
            Increase cost by one
    Set mn to cost
    For j from 1 up through the length of customers:
        Set c to the entry just before position j in customers
        Add 1 if c equals “N”, otherwise negative 1 to cost
        If cost is less than mn:
            Set mn to cost
            Set ans to j
    Return ans`,python:`FUNCTION bestClosingTime(customers)
    Start ans at 0
    Set mn and cost to the number of occurrences of "Y" in customers

    For each c in customers, counting j from 1:
        Add 1 if c equals "N", otherwise negative 1 to cost
        If cost is less than mn:
            Set ans to j and mn to cost
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function bestClosingTime(customers) {
    let ans = 0;
    let cost = 0;
    for (const ch of customers) {
        if (ch === 'Y') {
            cost++;
        }
    }
    let mn = cost;
    for (let j = 1; j <= customers.length; j++) {
        const c = customers[j - 1];
        cost += c === 'N' ? 1 : -1;
        if (cost < mn) {
            mn = cost;
            ans = j;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2574:{pseudocode:{javascript:`FUNCTION left right difference(nums)
    Assign simultaneously: l receives 0, r receives the result of combining entries of nums using the rule taking a and b and returning a plus b, starting with 0
    Start ans with no collected answers
    For each x in nums:
        Subtract x from r
        Include the absolute value of l minus r in ans
        Add x to l
    Return ans`,python:`FUNCTION leftRightDifference(nums)
    Set l to 0 and r to the sum of nums
    Collect the answers in an initially empty list called ans

    For each x in nums:
        Subtract x from r
        Append the absolute value of l minus r to ans
        Add x to l
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function leftRightDifference(nums) {
    let [l, r] = [0, nums.reduce((a, b) => a + b, 0)];
    const ans = [];
    for (const x of nums) {
        r -= x;
        ans.push(Math.abs(l - r));
        l += x;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2657:{pseudocode:{javascript:`FUNCTION find the prefix common array(A, B)
    Set n to the length of A
    Set cnt1 to a list with n plus 1 slots filled with 0
    Set cnt2 to a list with n plus 1 slots filled with 0
    Set ans to a list with n slots filled with 0
    For i from 0 up to but excluding n:
        Increase the entry in cnt1 at (the entry in A at i) by one
        Increase the entry in cnt2 at (the entry in B at i) by one
        For j from 1 up through n:
            Add the smaller of the entry in cnt1 at j and the entry in cnt2 at j to the entry in ans at i
    Return ans`,python:`FUNCTION findThePrefixCommonArray(A, B)
    Collect the answers in an initially empty list called ans
    Set cnt1 to an empty frequency map
    Set cnt2 to an empty frequency map

    For each a and b in the corresponding entries of A and B in parallel:
        Add 1 to cnt1 at a
        Add 1 to cnt2 at b
        Use the sum of a sequence of the lesser of v and cnt2 at x, for each x and v in the key and value pairs in cnt1 as t
        Append t to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findThePrefixCommonArray(A, B) {
    const n = A.length;
    const cnt1 = Array(n + 1).fill(0);
    const cnt2 = Array(n + 1).fill(0);
    const ans = Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        ++cnt1[A[i]];
        ++cnt2[B[i]];
        for (let j = 1; j <= n; ++j) {
            ans[i] += Math.min(cnt1[j], cnt2[j]);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2965:{pseudocode:{javascript:`FUNCTION find missing and repeated values(grid)
    Set n to the length of grid
    Set cnt to a list with (n times n) plus 1 slots filled with 0
    Set ans to a list with 2 slots filled with 0
    For each row in grid:
        For each x in row:
            If the value of the entry in cnt at x after increasing it by one equals 2:
                Set the first entry of ans to x
    Set x to 1
    Repeat, increasing x by one after each pass:
        If the entry in cnt at x equals 0:
            Set the entry in ans at 1 to x
            Return ans`,python:`FUNCTION findMissingAndRepeatedValues(grid)
    Use n for the number of entries in grid
    Prepare cnt for every index from zero through n times n, with 0 as the initial value

    For each row in grid:
        For each v in row:
            Add 1 to cnt at v
    Prepare ans with 2 slots, each initially holding 0

    For i from 1 through n times n:
        If cnt at i equals 2:
            Set ans at 0 to i
        If cnt at i equals 0:
            Set ans at 1 to i
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findMissingAndRepeatedValues(grid) {
    const n = grid.length;
    const cnt = Array(n * n + 1).fill(0);
    const ans = Array(2).fill(0);
    for (const row of grid) {
        for (const x of row) {
            if (++cnt[x] === 2) {
                ans[0] = x;
            }
        }
    }
    for (let x = 1;; ++x) {
        if (cnt[x] === 0) {
            ans[1] = x;
            return ans;
        }
    }
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3016:{pseudocode:{javascript:`FUNCTION minimum pushes(word)
    Set cnt to a list with 26 slots filled with 0
    For each c in word:
        Increase the entry in cnt at (the difference between the character code at index 0 in c and the character code at index 0 in “a”) by one
    Sort cnt in place from largest to smallest
    Set ans to 0
    For i from 0 up to but excluding 26:
        Add (((i divided by 8) bitwise OR 0) plus 1) times the entry in cnt at i to ans
    Return ans`,python:`FUNCTION minimumPushes(word)
    Count each distinct value in word and keep its frequency in cnt
    Start ans at 0

    For each x in a sorted copy of the values in cnt in descending order, counting i from 0:
        Add ((i divided by 8, rounded down) plus 1) times x to ans
    Return ans`}},3151:{pseudocode:{javascript:`FUNCTION is array special(nums)
    For i from 1 up to but excluding the length of nums:
        If (the remainder of the entry in nums at i divided by 2) equals (the remainder of the entry just before position i in nums divided by 2):
            Return false
    Return true`,python:`FUNCTION isArraySpecial(nums)
    Return whether every value in a sequence of the remainder when a is divided by 2 differs from the remainder when b is divided by 2, for each a and b in the result of calling pairwise with nums is true`},javascript:{language:"javascript",label:"JavaScript",code:`function isArraySpecial(nums) {
    for (let i = 1; i < nums.length; ++i) {
        if (nums[i] % 2 === nums[i - 1] % 2) {
            return false;
        }
    }
    return true;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3289:{pseudocode:{javascript:`FUNCTION get sneaky numbers(nums)
    Start ans with no collected answers
    Set cnt to a list with 100 slots filled with 0
    For each x in nums:
        If the value of the entry in cnt at x after increasing it by one is greater than 1:
            Include x in ans
    Return ans`,python:`FUNCTION getSneakyNumbers(nums)
    Count each distinct value in nums and keep its frequency in cnt
    Build a new list for the answer:
        For each x and v in the key and value pairs in cnt:
            If v equals 2:
                Append x to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function getSneakyNumbers(nums) {
    const ans = [];
    const cnt = Array(100).fill(0);
    for (const x of nums) {
        if (++cnt[x] > 1) {
            ans.push(x);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3731:{pseudocode:{javascript:`FUNCTION find missing elements(nums)
    Assign simultaneously: mn receives 100, mx receives 0
    Set s to an empty set
    For each x in nums:
        Update mn only if x is smaller
        Update mx only if x is larger
        Add x to s
    Start ans with no collected answers
    For x from mn plus 1 up to but excluding mx:
        If s does not contain x:
            Include x in ans
    Return ans`,python:`FUNCTION findMissingElements(nums)
    Set mn to the smallest value in nums and mx to the largest value in nums
    Use a set of the distinct values in nums as s
    Build a new list for the answer:
        For x from mn plus 1 up to but excluding mx:
            If x is missing from s:
                Append x to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function findMissingElements(nums) {
    let [mn, mx] = [100, 0];
    const s = new Set();
    for (const x of nums) {
        mn = Math.min(mn, x);
        mx = Math.max(mx, x);
        s.add(x);
    }
    const ans = [];
    for (let x = mn + 1; x < mx; ++x) {
        if (!s.has(x)) {
            ans.push(x);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
