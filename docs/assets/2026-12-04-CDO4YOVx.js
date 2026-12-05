const r=3884,e="2026-12-04",t={kind:"same-approach",summary:"Both solutions check mirrored characters from the outside in and return the earliest matching index.",details:["The catalog computes the partner from a single left index. This solution keeps a right pointer and moves it inward after each mismatch.","The catalog loop includes the index at half the string length, rounded down. For an even-length string with no match, this repeats the innermost pair in reverse. Stopping when the pointers cross avoids that extra comparison. Both versions check the middle character of an odd-length string."]},n=[{title:"Compare mirrored characters from the outside in",code:`var firstMatchingIndex = function(s) {
    let left = 0;
    let right = s.length - 1;

    while (left <= right) {
        if (s[left] === s[right]) {
            return left;
        }

        left++;
        right--;
    }

    return -1;
};`,pythonCode:`class Solution:
    def firstMatchingIndex(self, s: str) -> int:
        left = 0
        right = len(s) - 1

        while left <= right:
            if s[left] == s[right]:
                return left

            left += 1
            right -= 1

        return -1`,intuition:"Each position has a partner the same distance from the other end. Comparing the outer pair first gives index 0 the first chance to match. Moving both pointers inward gives index 1 the next chance, then index 2.",approach:"Place one pointer at each end. Compare their characters while the left pointer is at or before the right pointer. On a match, return the left index. On a mismatch, move both pointers one step inward. If they cross, return -1.",hints:["The partner of the first character is the last character. Which position pairs with the second character?","After a mismatch, which two pointer moves would preserve the same distance from each end?","For an odd-length string, what happens when both pointers reach the same position?"],englishPseudocode:{javascript:`FUNCTION find the first matching index in the string
    Start the left pointer at the first character
    Start the right pointer at the last character

    While the pointers have not crossed
        If their characters match
            Return the left index, the earliest match found

        Move the left pointer one place toward the center
        Move the right pointer one place toward the center

    Return negative one because every mirrored pair differed`,python:`FUNCTION find the first matching index in the string
    Start the left pointer at the first character
    Start the right pointer at the last character

    While the pointers have not crossed
        If their characters match
            Return the left index, the earliest match found

        Move the left pointer one place toward the center
        Move the right pointer one place toward the center

    Return negative one because every mirrored pair differed`},explanation:"Moving both pointers one step per round keeps them equally far from their respective ends. Every smaller left index has already been checked. A match therefore gives the smallest valid index. A character in the center of an odd-length string always matches itself. After the pointers cross, checking further would repeat earlier pairs in reverse.",timeComplexity:"O(N) worst case, O(1) when the first pair matches",timeComplexityBreakdown:{variables:"N is the number of characters in the input string.",phases:[{label:"Place the two pointers",cost:"O(1)"},{label:"Compare at most half the string’s length in pairs, rounded up",cost:"O(N) worst case"},{label:"Return the match or signal that no match exists",cost:"O(1)"}],simplifications:["At most ⌈N / 2⌉ comparisons, each taking O(1) time","O(1) + O(⌈N / 2⌉) + O(1) = O(N)"],note:"A match at the two ends takes just one comparison. An even-length string with no match requires exactly N / 2 comparisons."},spaceComplexity:"O(1) auxiliary space",variables:{N:"number of characters in the input string s"},example:`s = "abcacbd" → 1
s = "abc" → 1
s = "abcdab" → -1`,walkthrough:`s = "abcacbd". Start with left = 0 and right = 6.
1. Compare index 0 ('a') with index 6 ('d'). They differ. Move left to 1 and right to 5.
2. Compare index 1 ('b') with index 5 ('b'). They match. Return 1 immediately. Index 0 was already ruled out.

s = "abc". Start with left = 0 and right = 2.
1. Compare index 0 ('a') with index 2 ('c'). They differ. Move both pointers to 1.
2. Both now point to the middle 'b'. The loop allows equality, so compare index 1 with itself and return 1.

s = "abcdab". Start with left = 0 and right = 5.
1. Compare index 0 ('a') with index 5 ('b'). They differ. Move to (1, 4).
2. Compare index 1 ('b') with index 4 ('a'). They differ. Move to (2, 3).
3. Compare index 2 ('c') with index 3 ('d'). They differ. Move to (3, 2).
4. The pointers have crossed. Every mirrored pair has been compared, so return -1.`,pythonWalkthrough:`s = "abcacbd". Start with left = 0 and right = 6.
1. Compare index 0 ('a') with index 6 ('d'). They differ. Move left to 1 and right to 5.
2. Compare index 1 ('b') with index 5 ('b'). They match. Return 1 immediately. Index 0 was already ruled out.

s = "abc". Start with left = 0 and right = 2.
1. Compare index 0 ('a') with index 2 ('c'). They differ. Move both pointers to 1.
2. Both now point to the middle 'b'. The loop allows equality, so compare index 1 with itself and return 1.

s = "abcdab". Start with left = 0 and right = 5.
1. Compare index 0 ('a') with index 5 ('b'). They differ. Move to (1, 4).
2. Compare index 1 ('b') with index 4 ('a'). They differ. Move to (2, 3).
3. Compare index 2 ('c') with index 3 ('d'). They differ. Move to (3, 2).
4. The pointers have crossed. Every mirrored pair has been compared, so return -1.`}],i={id:3884,date:e,comparison:t,solutions:n};export{t as comparison,e as date,i as default,r as id,n as solutions};
