const t={342:{pseudocode:{javascript:`FUNCTION is power of four(n)
    Return whether n is greater than 0 and (n bitwise AND (n minus 1)) equals 0 and (n bitwise AND 2863311530) equals 0`,python:`FUNCTION isPowerOfFour(n)
    Return n is greater than 0 and n with its lowest set bit cleared equals 0 and n bitwise AND 2863311530 equals 0`}},401:{pseudocode:{javascript:`FUNCTION read binary watch(turned on)
    Start ans with no collected answers
    For i from 0 up to but excluding 12:
        For j from 0 up to but excluding 60:
            If (the sum of the result of bit count with i and the result of bit count with j) equals turned on:
                Include the text formed by joining i, “:” and the result of pad start on the result of to string on j with 2 and “0” in ans
    Return ans
FUNCTION bit count(i)
    Set i to i minus ((i shifted right with zero fill by 1) bitwise AND 1431655765)
    Set i to (i bitwise AND 858993459) plus ((i shifted right with zero fill by 2) bitwise AND 858993459)
    Set i to (i plus (i shifted right with zero fill by 4)) bitwise AND 252645135
    Set i to i plus (i shifted right with zero fill by 8)
    Set i to i plus (i shifted right with zero fill by 16)
    Return i bitwise AND 63`,python:`FUNCTION readBinaryWatch(turned on)
    Build a new list for the answer:
        For i from 0 up to but excluding 12:
            For j from 0 up to but excluding 60:
                If the number of occurrences of "1" in the binary representation of i including its prefix plus the binary representation of j including its prefix equals turned on:
                    Append the result of calling format on "{:d}:{:02d}" with i and j to the new list
    Return the completed list`},javascript:{language:"javascript",label:"JavaScript",code:`function readBinaryWatch(turnedOn) {
    const ans = [];
    for (let i = 0; i < 12; ++i) {
        for (let j = 0; j < 60; ++j) {
            if (bitCount(i) + bitCount(j) === turnedOn) {
                ans.push(\`\${i}:\${j.toString().padStart(2, '0')}\`);
            }
        }
    }
    return ans;
}
function bitCount(i) {
    i = i - ((i >>> 1) & 0x55555555);
    i = (i & 0x33333333) + ((i >>> 2) & 0x33333333);
    i = (i + (i >>> 4)) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},693:{pseudocode:{javascript:`FUNCTION has alternating bits(n)
    Set prev to negative 1
    While n differs from 0:
        Set curr to n bitwise AND 1
        If prev equals curr:
            Return false
        Remember curr as prev before moving on
        Set n to n shifted right by 1
    Return true`,python:`FUNCTION hasAlternatingBits(n)
    Set prev to negative 1

    While n is nonzero:
        Set curr to the last binary digit of n
        If prev equals curr:
            Return false
        Set prev to curr
        Set n to n shifted right by 1
    Return true`},javascript:{language:"javascript",label:"JavaScript",code:`function hasAlternatingBits(n) {
    let prev = -1;
    while (n !== 0) {
        const curr = n & 1;
        if (prev === curr) {
            return false;
        }
        prev = curr;
        n >>= 1;
    }
    return true;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},762:{pseudocode:{javascript:`FUNCTION count prime set bits(left, right)
    Set primes to a set initialized from a list containing 2, 3, 5, 7, 11, 13, 17 and 19
    Set ans to 0
    For i from left up through right:
        Set bits to the result of bit count with i
        If primes contains bits:
            Increase ans by one
    Return ans
FUNCTION bit count(i)
    Set i to i minus ((i shifted right with zero fill by 1) bitwise AND 1431655765)
    Set i to (i bitwise AND 858993459) plus ((i shifted right with zero fill by 2) bitwise AND 858993459)
    Set i to (i plus (i shifted right with zero fill by 4)) bitwise AND 252645135
    Set i to i plus (i shifted right with zero fill by 8)
    Set i to i plus (i shifted right with zero fill by 16)
    Return i bitwise AND 63`,python:`FUNCTION countPrimeSetBits(left, right)
    Set primes to a set containing 2, 3, 5, 7, 11, 13, 17, and 19
    Return the sum of a sequence of the result of calling bit_count on i with no arguments is in primes, for i from left through right`},javascript:{language:"javascript",label:"JavaScript",code:`function countPrimeSetBits(left, right) {
    const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19]);
    let ans = 0;
    for (let i = left; i <= right; i++) {
        const bits = bitCount(i);
        if (primes.has(bits)) {
            ans++;
        }
    }
    return ans;
}
function bitCount(i) {
    i = i - ((i >>> 1) & 0x55555555);
    i = (i & 0x33333333) + ((i >>> 2) & 0x33333333);
    i = (i + (i >>> 4)) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1009:{pseudocode:{javascript:`FUNCTION bitwise complement(n)
    If n equals 0:
        Return 1
    Set ans to 0
    Set i to 0
    While n, setting n to n shifted right by 1 after each pass:
        Set ans to ans bitwise OR (((n bitwise AND 1) bitwise XOR 1) shifted left by the value of i before increasing it by one)
    Return ans`,python:`FUNCTION bitwiseComplement(n)
    If n equals 0:
        Return 1
    Set ans and i to 0

    While n is nonzero:
        Set ans to ans bitwise OR (((the last binary digit of n) bitwise XOR 1) shifted left by i)
        Add 1 to i
        Set n to n shifted right by 1
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function bitwiseComplement(n) {
    if (n === 0) {
        return 1;
    }
    let ans = 0;
    for (let i = 0; n; n >>= 1) {
        ans |= ((n & 1) ^ 1) << i++;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1486:{pseudocode:{javascript:`FUNCTION xor operation(n, start)
    Set ans to 0
    For i from 0 up to but excluding n:
        Set ans to ans bitwise XOR (start plus (2 times i))
    Return ans`,python:`FUNCTION xorOperation(n, start)
    Return the result of calling reduce with xor and a sequence of start plus (2 times i), for i from 0 up to but excluding n`},javascript:{language:"javascript",label:"JavaScript",code:`function xorOperation(n, start) {
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        ans ^= start + 2 * i;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1980:{pseudocode:{javascript:`FUNCTION find different binary string(nums)
    Set mask to 0
    For each x in nums:
        Set cnt to the number of entries in the characters of x equal to “1”
        Set mask to mask bitwise OR (1 shifted left by cnt)
    Set i to 0
    Repeat, increasing i by one after each pass:
        If ((mask shifted right by i) bitwise AND 1) equals 0:
            Return the sum of “1” repeated i times and “0” repeated the length of nums minus i times`,python:`FUNCTION findDifferentBinaryString(nums)
    Start mask at 0

    For each x in nums:
        Set mask to mask bitwise OR (1 shifted left by the number of occurrences of "1" in x)

    For each i in the result of calling count with 0:
        If (the last binary digit of mask shifted right by i) bitwise XOR 1:
            Return ("1" times i) plus ("0" times (the length of nums minus i))`}},2220:{pseudocode:{javascript:`FUNCTION min bit flips(start, goal)
    Return the result of bit count with start bitwise XOR goal

FUNCTION bit count(i)
    Set i to i minus ((i shifted right with zero fill by 1) bitwise AND 1431655765)
    Set i to (i bitwise AND 858993459) plus ((i shifted right with zero fill by 2) bitwise AND 858993459)
    Set i to (i plus (i shifted right with zero fill by 4)) bitwise AND 252645135
    Set i to i plus (i shifted right with zero fill by 8)
    Set i to i plus (i shifted right with zero fill by 16)
    Return i bitwise AND 63`,python:`FUNCTION minBitFlips(start, goal)
    Return the result of calling bit_count on start bitwise XOR goal with no arguments`}}};export{t as default};
