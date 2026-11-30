const n={821:{pseudocode:{javascript:`FUNCTION shortest to char(s, c)
    Set n to the length of s
    Set inf to 1 shifted left by 30
    Set ans to a list with n slots filled with inf
    Set i to 0
    Set pre to negative inf
    While i is less than n, increasing i by one after each pass:
        If the entry in s at i equals c:
            Set pre to i
        Set the entry in ans at i to i minus pre
    Set i to n minus 1
    Set suf to inf
    While i is at least 0, decreasing i by one after each pass:
        If the entry in s at i equals c:
            Set suf to i
        Update the entry in ans at i only if suf minus i is smaller
    Return ans`,python:`FUNCTION shortestToChar(s, c)
    Use n for the number of entries in s
    Prepare ans with n slots, each initially holding n
    Set pre to negative inf

    For each ch in s, counting i from 0:
        If ch equals c:
            Set pre to i
        Keep i minus pre as ans at i if it is smaller than the current value
    Set suf to inf

    For i from n minus 1 down through 0:
        If s at i equals c:
            Set suf to i
        Keep suf minus i as ans at i if it is smaller than the current value
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function shortestToChar(s, c) {
    const n = s.length;
    const inf = 1 << 30;
    const ans = new Array(n).fill(inf);
    for (let i = 0, pre = -inf; i < n; ++i) {
        if (s[i] === c) {
            pre = i;
        }
        ans[i] = i - pre;
    }
    for (let i = n - 1, suf = inf; i >= 0; --i) {
        if (s[i] === c) {
            suf = i;
        }
        ans[i] = Math.min(ans[i], suf - i);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},832:{pseudocode:{javascript:`FUNCTION flip and invert image(image)
    For each row in image:
        Set i to 0
        Set j to the last index of row
        While i is less than j, evaluating the last value after evaluating the value of i after increasing it by one then the value of j after decreasing it by one after each pass:
            If the entry in row at i equals the entry in row at j:
                Set the entry in row at i to the entry in row at i bitwise XOR 1
                Set the entry in row at j to the entry in row at j bitwise XOR 1
        If i equals j:
            Set the entry in row at i to the entry in row at i bitwise XOR 1
    Return image`,python:`FUNCTION flipAndInvertImage(image)
    Use n for the number of entries in image

    For each row in image:
        Set i to 0 and j to n minus 1

        While i is less than j:
            If row at i equals row at j:
                Set row at i to row at i bitwise XOR 1
                Set row at j to row at j bitwise XOR 1
            Set i to i plus 1 and j to j minus 1 together, using the old values
        If i equals j:
            Set row at i to row at i bitwise XOR 1
    Return image`}},917:{pseudocode:{javascript:`FUNCTION reverse only letters(s)
    Set cs to a list containing all entries of s
    Assign simultaneously: i receives 0, j receives the last index of cs
    While i is less than j:
        While the test for the entry in cs at i matches the pattern for “[a-zA-Z]” fails and i is less than j:
            Increase i by one
        While the test for the entry in cs at j matches the pattern for “[a-zA-Z]” fails and i is less than j:
            Decrease j by one
        Swap the entry in cs at i and the entry in cs at j
        Increase i by one
        Decrease j by one
    Return cs joined without a separator`,python:`FUNCTION reverseOnlyLetters(s)
    Use a list of the values in s as cs
    Set i to 0 and j to the last index of cs

    While i is less than j:
        While i is less than j and not (the result of calling isalpha on cs at i with no arguments):
            Move i one position forward

        While i is less than j and not (the result of calling isalpha on cs at j with no arguments):
            Move j one position back
        If i is less than j:
            Swap cs at i and cs at j
            Set i to i plus 1 and j to j minus 1 together, using the old values
    Return cs joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function reverseOnlyLetters(s) {
    const cs = [...s];
    let [i, j] = [0, cs.length - 1];
    while (i < j) {
        while (!/[a-zA-Z]/.test(cs[i]) && i < j) {
            i++;
        }
        while (!/[a-zA-Z]/.test(cs[j]) && i < j) {
            j--;
        }
        [cs[i], cs[j]] = [cs[j], cs[i]];
        i++;
        j--;
    }
    return cs.join('');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},922:{pseudocode:{javascript:`FUNCTION sort array by parity ii(nums)
    Set i to 0
    Set j to 1
    While i is less than the length of nums, setting i to i plus 2 after each pass:
        If the remainder of the entry in nums at i divided by 2:
            While the remainder of the entry in nums at j divided by 2:
                Add 2 to j
            Swap the entry in nums at i and the entry in nums at j
    Return nums`,python:`FUNCTION sortArrayByParityII(nums)
    Set n to the length of nums and j to 1

    For i from 0 toward n (exclusive), stepping by 2:
        If the remainder when nums at i is divided by 2:
            While the remainder when nums at j is divided by 2:
                Add 2 to j
            Swap nums at i and nums at j
    Return nums`}},1089:{pseudocode:{javascript:`FUNCTION duplicate zeros(arr)
    Set write to the last index of arr
    For each x in arr:
        If x equals 0:
            Increase write by one
    Scan arr from last to first, using read as the index:
        Set x to the entry in arr at read
        If write is less than the length of arr:
            Set the entry in arr at write to x
        Decrease write by one
        If x equals 0:
            If write is less than the length of arr:
                Set the entry in arr at write to 0
            Decrease write by one`,python:`FUNCTION duplicateZeros(arr)
    Use n for the number of entries in arr
    Set i to negative 1 and k to 0

    While k is less than n:
        Move i one position forward
        Add 1 if arr at i, otherwise 2 to k
    Set j to n minus 1
    If k equals n plus 1:
        Set arr at j to 0
        Set i to i minus 1 and j to j minus 1 together, using the old values

    While j with every bit flipped:
        If arr at i equals 0:
            Set arr at j and the entry before position j in arr to arr at i
            Move j one position back
        Otherwise:
            Set arr at j to arr at i
        Set i to i minus 1 and j to j minus 1 together, using the old values`},javascript:{language:"javascript",label:"JavaScript",code:`function duplicateZeros(arr) {
    let write = arr.length - 1;
    for (const x of arr) if (x === 0) write++;
    for (let read = arr.length - 1; read >= 0; read--) {
      const x = arr[read];
      if (write < arr.length) arr[write] = x;
      write--;
      if (x === 0) {
        if (write < arr.length) arr[write] = 0;
        write--;
      }
    }
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},2e3:{pseudocode:{javascript:`FUNCTION reverse prefix(word, ch)
    Set i to the sum of the first index of ch in word, or negative one if absent and 1
    If the test for i fails:
        Return word
    Return the sum of a list containing all entries of the portion of word from 0 up to but excluding i reversed in place joined without a separator and the portion of word from i through the end`,python:`FUNCTION reversePrefix(word, ch)
    Set i to the result of calling find on word with ch
    If i equals negative 1:
        Return word
    Otherwise, return the portion of word starting at i stepping by negative 1 plus the portion of word starting at i plus 1`},javascript:{language:"javascript",label:"JavaScript",code:`function reversePrefix(word, ch) {
    const i = word.indexOf(ch) + 1;
    if (!i) {
        return word;
    }
    return [...word.slice(0, i)].reverse().join('') + word.slice(i);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2486:{pseudocode:{javascript:`FUNCTION append characters(s, t)
    Set j to 0
    For each c in s:
        If c equals the entry in t at j:
            Increase j by one
    Return the length of t minus j`,python:`FUNCTION appendCharacters(s, t)
    Set n to the length of t and j to 0

    For each c in s:
        If j is less than n and c equals t at j:
            Move j one position forward
    Return n minus j`},javascript:{language:"javascript",label:"JavaScript",code:`function appendCharacters(s, t) {
    let j = 0;
    for (const c of s) {
        if (c === t[j]) {
            ++j;
        }
    }
    return t.length - j;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2540:{pseudocode:{javascript:`FUNCTION get common(nums1, nums2)
    Set m to the length of nums1
    Set n to the length of nums2
    Set i to 0
    Set j to 0
    While i is less than m and j is less than n:
        If the entry in nums1 at i equals the entry in nums2 at j:
            Return the entry in nums1 at i
        If the entry in nums1 at i is less than the entry in nums2 at j:
            Increase i by one
        Otherwise:
            Increase j by one
    Return negative 1`,python:`FUNCTION getCommon(nums1, nums2)
    Set i and j to 0
    Set m to the length of nums1 and n to the length of nums2

    While i is less than m and j is less than n:
        If nums1 at i equals nums2 at j:
            Return nums1 at i
        If nums1 at i is less than nums2 at j:
            Move i one position forward
        Otherwise:
            Move j one position forward
    Return negative 1`},javascript:{language:"javascript",label:"JavaScript",code:`function getCommon(nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
        if (nums1[i] === nums2[j]) {
            return nums1[i];
        }
        if (nums1[i] < nums2[j]) {
            i++;
        }
        else {
            j++;
        }
    }
    return -1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
