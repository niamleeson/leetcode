const e=`A word has been split into prefix and suffix. Return the exact partner that can be placed before the word by mirroring the suffix around a palindromic prefix. Return null if this split cannot be used. Inputs contain lowercase English letters.

**Examples**

~~~text
prefix = "aba"
suffix = "xy"
Output = "yx"
~~~

~~~text
prefix = "ab"
suffix = "xy"
Output = null
~~~`,t=[{args:["aba","xy"],want:"yx"},{args:["ab","xy"],want:null},{args:["","abc"],want:"cba"}],n=[{title:"Find a word that can precede this split",intuition:"Once the outside letters mirror the suffix, the unmatched middle must read the same in both directions.",approach:`Check whether the prefix is a palindrome
    If it fails, return no partner
Reverse the suffix and return it as the required partner`,hints:["Which fragment will lie in the middle after the partner is attached?"],code:`function solve(prefix, suffix) {
    if (prefix !== [...prefix].reverse().join('')) return null;
    return [...suffix].reverse().join('');
}`,pythonCode:`def solve(prefix, suffix):
    if prefix != prefix[::-1]:
        return None
    return suffix[::-1]`,englishPseudocode:{javascript:`FUNCTION find a word that can precede this split
    Check whether the prefix is a palindrome
        If it fails, return no partner
    Reverse the suffix and return it as the required partner`,python:`FUNCTION find a word that can precede this split
    Check whether the prefix is a palindrome
        If it fails, return no partner
    Reverse the suffix and return it as the required partner`},walkthrough:"The prefix aba reads the same from either end. Reverse xy to get yx. Joining yx, aba and xy gives yxabaxy, a palindrome.",pythonWalkthrough:"The prefix aba reads the same from either end. Reverse xy to get yx. Joining yx, aba and xy gives yxabaxy, a palindrome.",explanation:"Once the outside letters mirror the suffix, the unmatched middle must read the same in both directions. The prefix aba reads the same from either end. Reverse xy to get yx. Joining yx, aba and xy gives yxabaxy, a palindrome.",example:`prefix = "aba"
suffix = "xy"
Output = "yx"`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"total number of letters in the two fragments"}}],r={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
