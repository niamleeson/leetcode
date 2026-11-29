const e=`Given lowercase ASCII text and a valid inclusive interval, return whether that interval reads the same in both directions.

**Examples**

\`\`\`text
text = "xabaz"
left = 1
right = 3
Output = true
\`\`\`

\`\`\`text
text = "abcd"
left = 1
right = 2
Output = false
\`\`\``,t=[{title:"Test a remaining mirror range",intuition:"A mirror test can begin anywhere inside the string. This makes it possible to test the remainder after one hypothetical deletion.",approach:"While two distinct positions remain. Return true when no unmatched pair remains.",hints:["A skipped character changes an interval endpoint. Does it require copying the substring?"],code:`function solve(text, left, right) {
    while (left < right) {
        if (text[left] !== text[right]) {
            return false;
        }
        left += 1;
        right -= 1;
    }
    return true;
}`,pythonCode:`def solve(text, left, right):
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    return True`,englishPseudocode:{javascript:`FUNCTION test a remaining mirror range
    While two distinct positions remain:
        If their characters differ, return false
        Move both ends inward
    Return true when no unmatched pair remains`,python:`FUNCTION test a remaining mirror range
    While two distinct positions remain:
        If their characters differ, return false
        Move both ends inward
    Return true when no unmatched pair remains`},walkthrough:`In xabaz the interval 1 through 3 spells aba.
The a at 1 matches the a at 3. Move both ends to 2.
Only b remains. Return true.`,pythonWalkthrough:`In xabaz the interval 1 through 3 spells aba.
The a at 1 matches the a at 3. Move both ends to 2.
Only b remains. Return true.`,explanation:"Once the ends agree, they can be removed from consideration without changing whether the remainder is a palindrome.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"Number of characters in the interval."},example:`text = "xabaz"
left = 1
right = 3
Output = true`}],n=[{args:["xabaz",1,3],want:!0},{args:["abcd",1,2],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
