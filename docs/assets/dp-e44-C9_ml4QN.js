const e=`Two increasing subsequences of length two end in 5 and 3. If 4 arrives next, which ending can use it?

first and second are ending values of subsequences with equal length. Return each usable ending, preserving input order.

**Examples**

\`\`\`text
first = 5
second = 3
value = 4
Output = [3]
\`\`\`

\`\`\`text
first = 1
second = 2
value = 3
Output = [1, 2]
\`\`\`

\`\`\`text
first = 4
second = 4
value = 4
Output = []
\`\`\``,n=[{title:"Keep the easier ending",intuition:"For equal-length increasing subsequences, a smaller last value makes more future values eligible to extend it. The next value must be strictly greater.",approach:"Check the incoming number against each of the two candidate endings and return the eligible endings in their supplied order.",hints:["If the new number equals an ending, would the longer sequence still increase strictly?"],code:`function solve(first, second, value) {
    const usable = [];
    if (first < value) usable.push(first);
    if (second < value) usable.push(second);
    return usable;
}`,pythonCode:`def solve(first, second, value):
    usable = []
    if first < value:
        usable.append(first)
    if second < value:
        usable.append(second)
    return usable`,englishPseudocode:{javascript:`FUNCTION keep the easier ending
    Consider each of the two existing endings
        Keep it if the incoming value is strictly greater
    Return the usable endings in their given order`,python:`FUNCTION keep the easier ending
    Consider each of the two existing endings
        Keep it if the incoming value is strictly greater
    Return the usable endings in their given order`},walkthrough:`The two endings are 5 and 3.
Incoming 4 cannot extend 5, since 4 is smaller.
It can extend 3.
Return [3].`,pythonWalkthrough:`The two endings are 5 and 3.
Incoming 4 cannot extend 5, since 4 is smaller.
It can extend 3.
Return [3].`,explanation:"For strict growth a candidate ending exactly equal to the incoming number fails the check. When both endings are smaller, both can extend.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 5
second = 3
value = 4
Output = [3]`}],t=[{args:[5,3,4],want:[3]},{args:[1,2,3],want:[1,2]},{args:[4,4,4],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
