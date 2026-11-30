const t={784:{pseudocode:{javascript:`FUNCTION letter case permutation(s)
    Set t to the characters of s
    Start ans with no collected answers
    FUNCTION dfs(i)
        If i is at least the length of t:
            Include t joined without a separator in ans
            Return to the caller
        Explore the choices from i plus 1
        If the character code at index 0 in the entry in t at i is at least 65:
            Set the entry in t at i to the character represented by code the character code at index 0 in the entry in t at i bitwise XOR 32
            Explore the choices from i plus 1
    Explore the choices from 0
    Return ans`,python:`FUNCTION letterCasePermutation(s)
    FUNCTION dfs(i)
        If i is at least the length of t:
            Append t joined into text using empty text as the separator to ans
            Return to the caller
        Explore with dfs using the next position for i
        If the result of calling isalpha on t at i with no arguments:
            Set t at i to the character with code the character code of t at i bitwise XOR 32
            Explore with dfs using the next position for i

    Use a list of the values in s as t
    Collect the answers in an initially empty list called ans
    Explore with dfs using i set to 0
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function letterCasePermutation(s) {
    const t = s.split('');
    const ans = [];
    const dfs = (i) => {
        if (i >= t.length) {
            ans.push(t.join(''));
            return;
        }
        dfs(i + 1);
        if (t[i].charCodeAt(0) >= 65) {
            t[i] = String.fromCharCode(t[i].charCodeAt(0) ^ 32);
            dfs(i + 1);
        }
    };
    dfs(0);
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1079:{pseudocode:{javascript:`FUNCTION num tile possibilities(tiles)
    Set cnt to a list with 26 slots filled with 0
    For each c in tiles:
        Increase the entry in cnt at (the difference between the character code at index 0 in c and the character code at index 0 in “A”) by one
    FUNCTION dfs(cnt)
        Set res to 0
        For i from 0 up to but excluding 26:
            If the entry in cnt at i is greater than 0:
                Increase res by one
                Decrease the entry in cnt at i by one
                Add the answer from exploring cnt to res
                Increase the entry in cnt at i by one
        Return res
    Return the answer from exploring cnt`,python:`FUNCTION numTilePossibilities(tiles)
    FUNCTION dfs(cnt)
        Start ans at 0

        For each i and x in the key and value pairs in cnt:
            If x is greater than 0:
                Add 1 to ans
                Subtract 1 from cnt at i
                Add the result of exploring with dfs using cnt to ans
                Add 1 to cnt at i
        Return ans

    Count each distinct value in tiles and keep its frequency in cnt
    Return the result of exploring with dfs using cnt`},javascript:{language:"javascript",label:"JavaScript",code:`function numTilePossibilities(tiles) {
    const cnt = new Array(26).fill(0);
    for (const c of tiles) {
        ++cnt[c.charCodeAt(0) - 'A'.charCodeAt(0)];
    }
    const dfs = (cnt) => {
        let res = 0;
        for (let i = 0; i < 26; ++i) {
            if (cnt[i] > 0) {
                ++res;
                --cnt[i];
                res += dfs(cnt);
                ++cnt[i];
            }
        }
        return res;
    };
    return dfs(cnt);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1415:{pseudocode:{javascript:`FUNCTION get happy string(n, k)
    Start ans with no collected answers
    Set s to an empty list
    FUNCTION dfs()
        If the length of s equals n:
            Include s joined without a separator in ans
            Return to the caller
        If the length of ans is at least k:
            Return to the caller
        For each c in “abc”:
            If s is empty or the result of at on s with negative 1 differs from c:
                Append c to s
                Explore the choices from the current state
                Remove the last item from s
    Explore the choices from the current state
    Return the entry just before position k in ans if present, otherwise an empty string`,python:`FUNCTION getHappyString(n, k)
    FUNCTION dfs()
        If the length of s equals n:
            Append s joined into text using empty text as the separator to ans
            Return to the caller
        If the length of ans is at least k:
            Return to the caller

        For each c in "abc":
            If not (s) or the last item in s differs from c:
                Append c to s
                Call dfs with no arguments
                Remove the last item from s

    Collect the answers in an initially empty list called ans
    Start s as an empty list
    Call dfs with no arguments
    If the length of ans is less than k:
        Return empty text
    Otherwise, return the entry before position k in ans`}},2044:{pseudocode:{javascript:`FUNCTION count max or subsets(nums)
    Set ans to 0
    Set mx to the result of combining entries of nums using the rule taking x and y and returning x bitwise OR y, starting with 0
    FUNCTION dfs(i, t)
        If i equals the length of nums:
            If t equals mx:
                Increase ans by one
            Return to the caller
        Explore the choices from i plus 1 and t
        Explore the choices from i plus 1 and t bitwise OR the entry in nums at i
    Explore the choices from 0 and 0
    Return ans`,python:`FUNCTION countMaxOrSubsets(nums)
    FUNCTION dfs(i, t)
        Use ans and mx from the enclosing function
        If i reaches the position just past the end of nums:
            If t equals mx:
                Add 1 to ans
            Return to the caller
        Explore with dfs using the next position for i and t
        Explore with dfs using the next position for i and t set to t bitwise OR nums at i

    Start ans at 0
    Set mx to the result of calling reduce with a function taking x, y and returning x bitwise OR y and nums
    Explore with dfs using i set to 0 and t set to 0
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function countMaxOrSubsets(nums) {
    let ans = 0;
    const mx = nums.reduce((x, y) => x | y, 0);
    const dfs = (i, t) => {
        if (i === nums.length) {
            if (t === mx) {
                ans++;
            }
            return;
        }
        dfs(i + 1, t);
        dfs(i + 1, t | nums[i]);
    };
    dfs(0, 0);
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{t as default};
