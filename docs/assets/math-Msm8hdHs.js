const n={319:{pseudocode:{javascript:`FUNCTION bulb switch(n)
    Return the square root of n rounded down`,python:`FUNCTION bulbSwitch(n)
    Return the result of calling sqrt with n converted to an integer`},javascript:{language:"javascript",label:"JavaScript",code:`function bulbSwitch(n) {
    return Math.floor(Math.sqrt(n));
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},386:{pseudocode:{javascript:`FUNCTION lexical order(n)
    Start ans with no collected answers
    Set v to 1
    For i from 0 up to but excluding n:
        Include v in ans
        If (v times 10) is at most n:
            Multiply v by 10
        Otherwise:
            While (the remainder of v divided by 10) equals 9 or v equals n:
                Set v to v divided by 10 rounded down
            Increase v by one
    Return ans`,python:`FUNCTION lexicalOrder(n)
    Collect the answers in an initially empty list called ans
    Start v at 1

    Repeat n times:
        Append v to ans
        If v times 10 is at most n:
            Multiply v by 10
        Otherwise:
            While the remainder when v is divided by 10 equals 9 or v plus 1 is greater than n:
                Set v to v divided by 10, rounded down
            Add 1 to v
    Return ans`}},405:{pseudocode:{javascript:`FUNCTION to hex(num)
    If num equals 0:
        Return “0”
    Set digits to “0123456789abcdef”
    Set result to an empty string
    Set shift to 28
    While shift is at least 0, setting shift to shift minus 4 after each pass:
        Set digit to (num shifted right with zero fill by shift) bitwise AND 15
        If result or digit differs from 0:
            Add the entry in digits at digit to result
    Return result`,python:`FUNCTION toHex(num)
    If num equals 0:
        Return "0"
    Start chars at "0123456789abcdef"
    Start s as an empty list

    For i from 7 down through 0:
        Set x to (num shifted right by (4 times i)) bitwise AND 15
        If s is not empty or x differs from 0:
            Append chars at x to s
    Return s joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function toHex(num) {
    if (num === 0) return '0';
    const digits = '0123456789abcdef';
    let result = '';
    for (let shift = 28; shift >= 0; shift -= 4) {
      const digit = (num >>> shift) & 15;
      if (result || digit !== 0) result += digits[digit];
    }
    return result;
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},507:{pseudocode:{javascript:`FUNCTION check perfect number(num)
    If num is at most 1:
        Return false
    Set s to 1
    For i from 2 up through num divided by i:
        If num is divisible by i:
            Add i to s
            If (i times i) differs from num:
                Add num divided by i to s
    Return whether s equals num`,python:`FUNCTION checkPerfectNumber(num)
    If num equals 1:
        Return false
    Set s to 1 and i to 2

    While i is at most num divided by i, rounded down:
        If num is divisible by i:
            Add i to s
            If i differs from num divided by i, rounded down:
                Add num divided by i, rounded down to s
        Add 1 to i
    Return s equals num`},javascript:{language:"javascript",label:"JavaScript",code:`function checkPerfectNumber(num) {
    if (num <= 1) {
        return false;
    }
    let s = 1;
    for (let i = 2; i <= num / i; ++i) {
        if (num % i === 0) {
            s += i;
            if (i * i !== num) {
                s += num / i;
            }
        }
    }
    return s === num;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},539:{pseudocode:{javascript:`FUNCTION find min difference(time points)
    If the length of time points is greater than 1440:
        Return 0
    Set n to the length of time points
    Set nums to a list with n plus 1 slots
    For i from 0 up to but excluding n:
        Unpack a list built by applying Number to each entry of the entry in time points at i split at “:” into hours, minutes, in order
        Set the entry in nums at i to (hours times 60) plus minutes
    Sort nums in place from smallest to largest
    Set the entry in nums at n to the sum of the first entry of nums and 1440
    Set ans to 1 shifted left by 30
    For i from 1 up through n:
        Update ans only if the difference between the entry in nums at i and the entry just before position i in nums is smaller
    Return ans`,python:`FUNCTION findMinDifference(time points)
    If the length of time points is greater than 1440:
        Return 0
    Use a sorted copy of a sequence of (the portion of x stopping before 2 converted to an integer times 60) plus the portion of x starting at 3 converted to an integer, for each x in time points in ascending order as nums
    Append nums at 0 plus 1440 to nums
    Return the smallest value in a sequence of b minus a, for each a and b in the result of calling pairwise with nums`},javascript:{language:"javascript",label:"JavaScript",code:`function findMinDifference(timePoints) {
    if (timePoints.length > 1440) {
        return 0;
    }
    const n = timePoints.length;
    const nums = Array(n + 1);
    for (let i = 0; i < n; ++i) {
        const [hours, minutes] = timePoints[i].split(':').map(Number);
        nums[i] = hours * 60 + minutes;
    }
    nums.sort((a, b) => a - b);
    nums[n] = nums[0] + 1440;
    let ans = 1 << 30;
    for (let i = 1; i <= n; ++i) {
        ans = Math.min(ans, nums[i] - nums[i - 1]);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},728:{pseudocode:{javascript:`FUNCTION self dividing numbers(left, right)
    FUNCTION check(x)
        Set y to x
        While y, setting y to y divided by 10 rounded down after each pass:
            If y is divisible by 10 or x is not divisible by the remainder of y divided by 10:
                Return false
        Return true
    Return the entries of a list built from a record with length set to the number of positions from left through right, counting both ends using the rule taking _ and i and returning i plus left that pass check`,python:`FUNCTION selfDividingNumbers(left, right)
    FUNCTION check(x)
        Set y to x

        While y is nonzero:
            If y is divisible by 10 or (the remainder when x is divided by (the remainder when y is divided by 10)):
                Return false
            Set y to y divided by 10, rounded down
        Return true

    Build a new list for the answer:
        For x from left through right:
            If the result of check with x:
                Append x to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function selfDividingNumbers(left, right) {
    const check = (x) => {
        for (let y = x; y; y = Math.floor(y / 10)) {
            if (y % 10 === 0 || x % (y % 10) !== 0) {
                return false;
            }
        }
        return true;
    };
    return Array.from({ length: right - left + 1 }, (_, i) => i + left).filter(check);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1295:{pseudocode:{javascript:`FUNCTION count values with an even number of digits
    Inspect the decimal representation of each value
        Count the value if its digits can be paired with none left over
    Return how many values qualified`,python:`FUNCTION count values with an even number of digits
    Inspect the decimal representation of each value
        Count the value if its digits can be paired with none left over
    Return how many values qualified`}},1304:{pseudocode:{javascript:`FUNCTION sum zero(n)
    Set ans to a list with n slots filled with 0
    Set i to 1
    Set j to 0
    While i is at most (n divided by 2), increasing i by one after each pass:
        Set the entry in ans at (the value of j before increasing it by one) to i
        Set the entry in ans at (the value of j before increasing it by one) to negative i
    Return ans`,python:`FUNCTION sumZero(n)
    Collect the answers in an initially empty list called ans

    For i from 0 up to but excluding n shifted right by 1:
        Append i plus 1 to ans
        Append the negative of (i plus 1) to ans
    If the last binary digit of n:
        Append 0 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function sumZero(n) {
    const ans = Array(n).fill(0);
    for (let i = 1, j = 0; i <= n / 2; ++i) {
        ans[j++] = i;
        ans[j++] = -i;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1344:{pseudocode:{javascript:`FUNCTION angle clock(hour, minutes)
    Set h to (30 times hour) plus (0.5 times minutes)
    Set m to 6 times minutes
    Set diff to the absolute value of h minus m
    Return the smaller of diff and 360 minus diff`,python:`FUNCTION angleClock(hour, minutes)
    Set h to (30 times hour) plus (0.5 times minutes)
    Set m to 6 times minutes
    Set diff to the absolute value of h minus m
    Return the lesser of diff and (360 minus diff)`},javascript:{language:"javascript",label:"JavaScript",code:`function angleClock(hour, minutes) {
    const h = 30 * hour + 0.5 * minutes;
    const m = 6 * minutes;
    const diff = Math.abs(h - m);
    return Math.min(diff, 360 - diff);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1534:{pseudocode:{javascript:`FUNCTION count good triplets(arr, a, b, c)
    Set n to the length of arr
    Set ans to 0
    For i from 0 up to but excluding n:
        For j from i plus 1 up to but excluding n:
            For k from j plus 1 up to but excluding n:
                If the absolute value of the difference between the entry in arr at i and the entry in arr at j is at most a and the absolute value of the difference between the entry in arr at j and the entry in arr at k is at most b and the absolute value of the difference between the entry in arr at i and the entry in arr at k is at most c:
                    Increase ans by one
    Return ans`,python:`FUNCTION countGoodTriplets(arr, a, b, c)
    Set ans to 0 and n to the length of arr

    For i from 0 up to but excluding n:
        For j from i plus 1 up to but excluding n:
            For k from j plus 1 up to but excluding n:
                Add the absolute value of arr at i minus arr at j is at most a and the absolute value of arr at j minus arr at k is at most b and the absolute value of arr at i minus arr at k is at most c to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countGoodTriplets(arr, a, b, c) {
    let n = arr.length;
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        for (let j = i + 1; j < n; ++j) {
            for (let k = j + 1; k < n; ++k) {
                if (Math.abs(arr[i] - arr[j]) <= a &&
                    Math.abs(arr[j] - arr[k]) <= b &&
                    Math.abs(arr[i] - arr[k]) <= c) {
                    ++ans;
                }
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1608:{pseudocode:{javascript:`FUNCTION special array(nums)
    Set n to the length of nums
    For i from 0 up through n:
        If i equals the result of combining entries of nums using the rule taking r and v and returning r plus (1 if v is at least i, otherwise 0), starting with 0:
            Return i
    Return negative 1`,python:`FUNCTION specialArray(nums)
    For x from 1 through the length of nums:
        Use the sum of a sequence of v is at least x, for each v in nums as cnt
        If cnt equals x:
            Return x
    Return negative 1`},javascript:{language:"javascript",label:"JavaScript",code:`function specialArray(nums) {
    const n = nums.length;
    for (let i = 0; i <= n; i++) {
        if (i === nums.reduce((r, v) => r + (v >= i ? 1 : 0), 0)) {
            return i;
        }
    }
    return -1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1652:{pseudocode:{javascript:`FUNCTION decrypt(code, k)
    Set n to the length of code
    Set ans to a list with n slots filled with 0
    If k equals 0:
        Return ans
    For i from 0 up to but excluding n:
        If k is greater than 0:
            For j from i plus 1 up to but excluding (i plus k) plus 1:
                Add the entry in code at (the remainder of j divided by n) to the entry in ans at i
        Otherwise:
            For j from i plus k up to but excluding i:
                Add the entry in code at (the remainder of (j plus n) divided by n) to the entry in ans at i
    Return ans`,python:`FUNCTION decrypt(code, k)
    Use n for the number of entries in code
    Prepare ans with n slots, each initially holding 0
    If k equals 0:
        Return ans

    For i from 0 up to but excluding n:
        If k is greater than 0:
            For j from i plus 1 through i plus k:
                Add code at (the remainder when j is divided by n) to ans at i
        Otherwise:
            For j from i plus k up to but excluding i:
                Add code at (the remainder when (j plus n) is divided by n) to ans at i
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function decrypt(code, k) {
    const n = code.length;
    const ans = Array(n).fill(0);
    if (k === 0) {
        return ans;
    }
    for (let i = 0; i < n; ++i) {
        if (k > 0) {
            for (let j = i + 1; j < i + k + 1; ++j) {
                ans[i] += code[j % n];
            }
        }
        else {
            for (let j = i + k; j < i; ++j) {
                ans[i] += code[(j + n) % n];
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1689:{pseudocode:{javascript:`FUNCTION find the fewest deci-binary addends
    A single addend can supply at most one unit to any digit column
    Read the largest digit across the columns
    Return that digit as the number of addends needed`,python:`FUNCTION find the fewest deci-binary addends
    A single addend can supply at most one unit to any digit column
    Read the largest digit across the columns
    Return that digit as the number of addends needed`},javascript:{language:"javascript",label:"JavaScript",code:`function minPartitions(n) {
    return Math.max(...n.split('').map(Number));
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1716:{pseudocode:{javascript:`FUNCTION total money(n)
    Set k to (n divided by 7) bitwise OR 0
    Set b to the remainder of n divided by 7
    Set s1 to ((((28 plus 28) plus (7 times (k minus 1))) times k) divided by 2) bitwise OR 0
    Set s2 to (((((((k plus 1) plus k) plus 1) plus b) minus 1) times b) divided by 2) bitwise OR 0
    Return s1 plus s2`,python:`FUNCTION totalMoney(n)
    Unpack the quotient rounded down and the remainder when dividing n by 7 into k and b, in order
    Set s1 to (((28 plus 28) plus (7 times (k minus 1))) times k) divided by 2, rounded down
    Set s2 to ((((((k plus 1) plus k) plus 1) plus b) minus 1) times b) divided by 2, rounded down
    Return s1 plus s2`},javascript:{language:"javascript",label:"JavaScript",code:`function totalMoney(n) {
    const k = (n / 7) | 0;
    const b = n % 7;
    const s1 = (((28 + 28 + 7 * (k - 1)) * k) / 2) | 0;
    const s2 = (((k + 1 + k + 1 + b - 1) * b) / 2) | 0;
    return s1 + s2;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1822:{pseudocode:{javascript:`FUNCTION find the sign of a product
    Begin with a positive sign
    For every factor
        A zero makes the entire product zero, so return immediately
        A negative factor reverses the sign
    Return the final sign`,python:`FUNCTION find the sign of a product
    Begin with a positive sign
    For every factor
        A zero makes the entire product zero, so return immediately
        A negative factor reverses the sign
    Return the final sign`}},1945:{pseudocode:{javascript:`FUNCTION get lucky(s, k)
    Set ans to an empty string
    For each c in s:
        Add (the difference between the character code at index 0 in c and the character code at index 0 in “a”) plus 1 to ans
    For i from 0 up to but excluding k:
        Set t to 0
        For each v in ans:
            Add v converted to a number to t
        Set ans to the text formed by joining t
    Return ans converted to a number`,python:`FUNCTION getLucky(s, k)
    Set s to a sequence of (the character code of c minus the character code of "a") plus 1 as text, for each c in s joined into text using empty text as the separator

    Repeat k times:
        Use the sum of a sequence of c converted to an integer, for each c in s as t
        Set s to t as text
    Return s converted to an integer`},javascript:{language:"javascript",label:"JavaScript",code:`function getLucky(s, k) {
    let ans = '';
    for (const c of s) {
        ans += c.charCodeAt(0) - 'a'.charCodeAt(0) + 1;
    }
    for (let i = 0; i < k; i++) {
        let t = 0;
        for (const v of ans) {
            t += Number(v);
        }
        ans = \`\${t}\`;
    }
    return Number(ans);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1975:{pseudocode:{javascript:`FUNCTION max matrix sum(matrix)
    Assign simultaneously: s receives 0, cnt receives 0, mi receives infinity
    For each row in matrix:
        For each x in row:
            If x is less than 0:
                Increase cnt by one
            Set y to the absolute value of x
            Add y to s
            Update mi only if y is smaller
    Return s if cnt is divisible by 2, otherwise s minus (2 times mi)`,python:`FUNCTION maxMatrixSum(matrix)
    Set mi to inf
    Set s and cnt to 0

    For each row in matrix:
        For each x in row:
            Add x is negative to cnt
            Set y to the absolute value of x
            Keep y as mi if it is smaller than the current value
            Add y to s
    If cnt is divisible by 2:
        Return s
    Otherwise, return s minus (mi times 2)`}},2006:{pseudocode:{javascript:`FUNCTION count kdifference(nums, k)
    Set ans to 0
    Set cnt to an empty dictionary
    For each num in nums:
        Add (the value stored under num minus k in cnt or zero if unset or empty) plus (the value stored under num plus k in cnt or zero if unset or empty) to ans
        Count one more occurrence of num in cnt, starting at zero for a new key
    Return ans`,python:`FUNCTION countKDifference(nums, k)
    Use n for the number of entries in nums
    Return the sum of a sequence of the absolute value of nums at i minus nums at j equals k, for i from 0 up to but excluding n, for j from i plus 1 up to but excluding n`},javascript:{language:"javascript",label:"JavaScript",code:`function countKDifference(nums, k) {
    let ans = 0;
    let cnt = new Map();
    for (let num of nums) {
        ans += (cnt.get(num - k) || 0) + (cnt.get(num + k) || 0);
        cnt.set(num, (cnt.get(num) || 0) + 1);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2176:{pseudocode:{javascript:`FUNCTION count pairs(nums, k)
    Set ans to 0
    For j from 1 up to but excluding the length of nums:
        For i from 0 up to but excluding j:
            If the entry in nums at i equals the entry in nums at j and i times j is divisible by k:
                Increase ans by one
    Return ans`,python:`FUNCTION countPairs(nums, k)
    Start ans at 0

    For j from 1 up to but excluding the length of nums:
        For each x in the portion of nums stopping before j, counting i from 0:
            Add x equals nums at j and i times j is divisible by k converted to an integer to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countPairs(nums, k) {
    let ans = 0;
    for (let j = 1; j < nums.length; ++j) {
        for (let i = 0; i < j; ++i) {
            if (nums[i] === nums[j] && (i * j) % k === 0) {
                ++ans;
            }
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2342:{pseudocode:{javascript:`FUNCTION maximum sum(nums)
    Set d to a list with 100 slots filled with 0
    Set ans to negative 1
    For each v in nums:
        Set x to 0
        Set y to v
        While y, setting y to (y divided by 10) bitwise OR 0 after each pass:
            Add the remainder of y divided by 10 to x
        If the entry in d at x:
            Update ans only if the sum of the entry in d at x and v is larger
        Update the entry in d at x only if v is larger
    Return ans`,python:`FUNCTION maximumSum(nums)
    Set d to a map that initializes each missing key to zero
    Set ans to negative 1

    For each v in nums:
        Set x to 0 and y to v

        While y:
            Add the remainder when y is divided by 10 to x
            Set y to y divided by 10, rounded down
        If x is in d:
            Keep the value recorded for x in d plus v as ans if it is larger than the current value
        Keep v as the value recorded for x in d if it is larger than the current value
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maximumSum(nums) {
    const d = Array(100).fill(0);
    let ans = -1;
    for (const v of nums) {
        let x = 0;
        for (let y = v; y; y = (y / 10) | 0) {
            x += y % 10;
        }
        if (d[x]) {
            ans = Math.max(ans, d[x] + v);
        }
        d[x] = Math.max(d[x], v);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2413:{pseudocode:{javascript:`FUNCTION smallest even multiple(n)
    Return n if n is divisible by 2, otherwise n times 2`,python:`FUNCTION smallestEvenMultiple(n)
    If n is divisible by 2:
        Return n
    Otherwise, return n times 2`},javascript:{language:"javascript",label:"JavaScript",code:`function smallestEvenMultiple(n) {
    return n % 2 === 0 ? n : n * 2;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2469:{pseudocode:{javascript:`FUNCTION convert a Celsius temperature
    Add the freezing-point offset for the Kelvin reading
    Scale the Celsius reading to Fahrenheit degrees and add its freezing-point offset
    Return Kelvin followed by Fahrenheit`,python:`FUNCTION convert a Celsius temperature
    Add the freezing-point offset for the Kelvin reading
    Scale the Celsius reading to Fahrenheit degrees and add its freezing-point offset
    Return Kelvin followed by Fahrenheit`},javascript:{language:"javascript",label:"JavaScript",code:`function convertTemperature(celsius) {
    return [celsius + 273.15, celsius * 1.8 + 32];
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2520:{pseudocode:{javascript:`FUNCTION count digits(num)
    Set ans to 0
    Set x to num
    While x, setting x to (x divided by 10) bitwise OR 0 after each pass:
        If num is divisible by the last decimal digit of x, keeping its sign:
            Increase ans by one
    Return ans`,python:`FUNCTION countDigits(num)
    Set ans to 0 and x to num

    While x:
        Unpack the quotient rounded down and the remainder when dividing x by 10 into x and val, in order
        Add num is divisible by val to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countDigits(num) {
    let ans = 0;
    for (let x = num; x; x = (x / 10) | 0) {
        if (num % (x % 10) === 0) {
            ++ans;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2535:{pseudocode:{javascript:`FUNCTION difference of sum(nums)
    Assign simultaneously: x receives 0, y receives 0
    For each v in nums:
        Add v to x
        While v, setting v to v divided by 10 rounded down after each pass:
            Add the remainder of v divided by 10 to y
    Return x minus y`,python:`FUNCTION differenceOfSum(nums)
    Set x and y to 0

    For each v in nums:
        Add v to x

        While v:
            Add the remainder when v is divided by 10 to y
            Set v to v divided by 10, rounded down
    Return x minus y`},javascript:{language:"javascript",label:"JavaScript",code:`function differenceOfSum(nums) {
    let [x, y] = [0, 0];
    for (let v of nums) {
        x += v;
        for (; v; v = Math.floor(v / 10)) {
            y += v % 10;
        }
    }
    return x - y;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2553:{pseudocode:{javascript:`FUNCTION separate digits(nums)
    Start ans with no collected answers
    For each num in nums:
        Set t to an empty list
        While num:
            Append the last decimal digit of num, keeping its sign to t
            Set num to num divided by 10 rounded down
        Include all entries of t reversed in place in ans
    Return ans`,python:`FUNCTION separateDigits(nums)
    Collect the answers in an initially empty list called ans

    For each x in nums:
        Start t as an empty list

        While x:
            Append the remainder when x is divided by 10 to t
            Set x to x divided by 10, rounded down
        Append every value from t in reverse order to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function separateDigits(nums) {
    const ans = [];
    for (let num of nums) {
        const t = [];
        while (num) {
            t.push(num % 10);
            num = Math.floor(num / 10);
        }
        ans.push(...t.reverse());
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2652:{pseudocode:{javascript:`FUNCTION sum of multiples(n)
    Set ans to 0
    For x from 1 up through n:
        If x is divisible by 3 or x is divisible by 5 or x is divisible by 7:
            Add x to ans
    Return ans`,python:`FUNCTION sumOfMultiples(n)
    Return the sum of a sequence of x, for x from 1 through n, where x is divisible by 3 or x is divisible by 5 or x is divisible by 7`},javascript:{language:"javascript",label:"JavaScript",code:`function sumOfMultiples(n) {
    let ans = 0;
    for (let x = 1; x <= n; ++x) {
        if (x % 3 === 0 || x % 5 === 0 || x % 7 === 0) {
            ans += x;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2894:{pseudocode:{javascript:`FUNCTION difference of sums(n, m)
    Set ans to 0
    For i from 1 up through n:
        Add i if the remainder of i divided by m, otherwise negative i to ans
    Return ans`,python:`FUNCTION differenceOfSums(n, m)
    Return the sum of a sequence of i if the remainder when i is divided by m, otherwise negative i, for i from 1 through n`},javascript:{language:"javascript",label:"JavaScript",code:`function differenceOfSums(n, m) {
    let ans = 0;
    for (let i = 1; i <= n; ++i) {
        ans += i % m ? i : -i;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3043:{pseudocode:{javascript:`FUNCTION longest common prefix(arr1, arr2)
    Set s to an empty set
    For each x in arr1:
        While x, setting x to x divided by 10 rounded down after each pass:
            Add x to s
    Set mx to 0
    For each x in arr2:
        While x, setting x to x divided by 10 rounded down after each pass:
            If s contains x:
                Update mx only if x is larger
                Stop this loop
    Return the sum of the result of log10 on Math with mx rounded down and 1 if mx is greater than 0, otherwise 0`,python:`FUNCTION longestCommonPrefix(arr1, arr2)
    Start s as an empty set

    For each x in arr1:
        While x:
            Add x to s
            Set x to x divided by 10, rounded down
    Start mx at 0

    For each x in arr2:
        While x:
            If x is in s:
                Keep x as mx if it is larger than the current value
                Exit this loop
            Set x to x divided by 10, rounded down
    If mx:
        Return the length of mx as text
    Otherwise, return 0`}},3190:{pseudocode:{javascript:`FUNCTION count the necessary adjustments
    Visit each value
        Count one adjustment if the value is between two multiples of three
    Return the total adjustments`,python:`FUNCTION count the necessary adjustments
    Visit each value
        Count one adjustment if the value is between two multiples of three
    Return the total adjustments`},javascript:{language:"javascript",label:"JavaScript",code:`function minimumOperations(nums) {
    return nums.reduce((acc, x) => acc + (x % 3 !== 0 ? 1 : 0), 0);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3658:{pseudocode:{javascript:`FUNCTION gcd of odd even sums(n)
    Return n`,python:`FUNCTION gcdOfOddEvenSums(n)
    Return n`},javascript:{language:"javascript",label:"JavaScript",code:`function gcdOfOddEvenSums(n) {
    return n;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3870:{pseudocode:{javascript:`FUNCTION count comma marks from one through the limit
    The values below one thousand contribute no comma
    Each remaining value in the allowed range contributes exactly one
    Return the number of such values, using zero if the limit is below one thousand`,python:`FUNCTION count comma marks from one through the limit
    The values below one thousand contribute no comma
    Each remaining value in the allowed range contributes exactly one
    Return the number of such values, using zero if the limit is below one thousand`},javascript:{language:"javascript",label:"JavaScript",code:`function countCommas(n) {
    return Math.max(0, n - 999);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3875:{pseudocode:{javascript:`FUNCTION decide whether uniform parity is attainable
    Return true because the permitted transformation can achieve uniform parity for every allowed input`,python:`FUNCTION decide whether uniform parity is attainable
    Return true because the permitted transformation can achieve uniform parity for every allowed input`},javascript:{language:"javascript",label:"JavaScript",code:`function uniformArray(nums1) {
    return true;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
