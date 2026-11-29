const e=`Two nonempty loads are planned. The first contains two nonnegative package weights a and b. The second weighs c. Split the first load between its packages. Return [largest load before the split, largest load after].

**Examples**

\`\`\`text
a = 2
b = 1
c = 2
Output = [3, 2]
\`\`\`

\`\`\`text
a = 0
b = 4
c = 4
Output = [4, 4]
\`\`\``,t=[{title:"Split one load without raising its limit",intuition:"Taking packages out of a nonnegative group cannot increase the weight of either piece.",approach:"Compare the heaviest of the two original loads with the heaviest of the three loads after the cut.",hints:["Can removing a nonnegative weight make the remaining load heavier?"],code:`function solve(a, b, c) {
    const before = Math.max(a + b, c);
    const after = Math.max(a, b, c);
    return [before, after];
}`,pythonCode:`def solve(a, b, c):
    before = max(a + b, c)
    after = max(a, b, c)
    return [before, after]`,englishPseudocode:{javascript:`FUNCTION split one load without raising its limit
    Combine the two packages to weigh the original first load
    Compare it with the untouched second load to find the old maximum
    After splitting, compare the two separate packages and the untouched load
    Return both maximum weights`,python:`FUNCTION split one load without raising its limit
    Combine the two packages to weigh the original first load
    Compare it with the untouched second load to find the old maximum
    After splitting, compare the two separate packages and the untouched load
    Return both maximum weights`},walkthrough:`1. Packages 2 and 1 share a load, and the other load weighs 2. Before splitting the heaviest load is 3.
2. Split the first load into [2] and [1]. The three loads now weigh 2, 1 and 2; their maximum is 2.
3. Return [3,2]. Both arrangements fit within the old maximum.`,pythonWalkthrough:`1. Packages 2 and 1 share a load, and the other load weighs 2. Before splitting the heaviest load is 3.
2. Split the first load into [2] and [1]. The three loads now weigh 2, 1 and 2; their maximum is 2.
3. Return [3,2]. Both arrangements fit within the old maximum.`,explanation:"When k does not exceed the number of packages, you can keep splitting nonempty groups until you have exactly k. This explains why a greedy count below k can pass.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 1
c = 2
Output = [3, 2]`}],a=[{args:[2,1,2],want:[3,2]},{args:[0,4,4],want:[4,4]},{args:[1,2,8],want:[8,8]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
