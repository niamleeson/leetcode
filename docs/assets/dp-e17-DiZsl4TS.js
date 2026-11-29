const e=`Using ordinary decimal digits and the bound 24, list the legal next digits after prefix 1, then after prefix 2. Keep both strings two positions wide.

Give decimal strings. The prefix is shorter than the bound and already legal.

**Examples**

\`\`\`text
bound = "24"
prefix = "2"
Output = [0, 1, 2, 3, 4]
\`\`\`

\`\`\`text
bound = "24"
prefix = "1"
Output = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
\`\`\``,t=[{title:"Follow an upper bound",intuition:"Only a prefix that is still equal to the bound needs to respect its next digit.",approach:"Use the next bound digit when the prefix matches and allow digits through nine otherwise.",hints:["What changes after the first digit falls below the bound?"],code:`function solve(bound, prefix) {
    let limit = (bound.slice(0, prefix.length) === prefix ? Number(bound[prefix.length]) : 9);
    return Array.from({ length: limit + 1 }, (_, digit) => digit);
}`,pythonCode:`def solve(bound, prefix):
    limit = int(bound[len(prefix)]) if bound[:len(prefix)] == prefix else 9
    return [digit for digit in range(limit + 1)]`,englishPseudocode:{javascript:`FUNCTION list the legal next digits
    Compare the prefix with the matching leading positions of the bound
    If equal, cap the next digit at the bound digit
    If already smaller, permit any decimal digit
    Return the digits from zero to the cap`,python:`FUNCTION list the legal next digits
    Compare the prefix with the matching leading positions of the bound
    If equal, cap the next digit at the bound digit
    If already smaller, permit any decimal digit
    Return the digits from zero to the cap`},walkthrough:`Bound 24 and prefix 2 agree so far.
The next bound digit is 4.
Return [0, 1, 2, 3, 4].`,pythonWalkthrough:`Bound 24 and prefix 2 agree so far.
The next bound digit is 4.
Return [0, 1, 2, 3, 4].`,explanation:"No suffix can make a shorter-valued prefix overtake the bound when the total number of positions stays fixed.",timeComplexity:"O(L + 10)",spaceComplexity:"O(L + 10)",variables:{L:"Length of the supplied prefix."},example:`bound = "24"
prefix = "2"
Output = [0, 1, 2, 3, 4]`}],i=[{args:["24","2"],want:[0,1,2,3,4]},{args:["24","1"],want:[0,1,2,3,4,5,6,7,8,9]}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
