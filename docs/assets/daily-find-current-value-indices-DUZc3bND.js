const e=`Write solve(nums, queries). All integers in nums are distinct. For each query value, return its zero-based index in nums, or −1 if it is missing. Return answers in query order. Answer repeated queries without searching nums again.

**Examples**

\`\`\`text
nums = [8, 3, 9]
queries = [3, 8, 5, 3]
Output = [1, 0, -1, 1]
\`\`\`

The repeated query for 3 uses the same stored index both times.

\`\`\`text
nums = []
queries = [4]
Output = [-1]
\`\`\`

An empty input contains no positions.`,n={question:"Which way should the lookup point so a query for 8 can return index 0? How will you distinguish 0 from a miss?",answer:"Store each value as a key and its index as the associated value. Use a missing-key fallback of −1 so index 0 remains a valid answer."},s=[{title:"Build a value-to-index lookup",intuition:"The array already tells you which value lives at each slot. Queries ask the reverse question.",approach:"Walk across nums once and record a position for each value. Read the map once per query and collect the answers.",hints:["What would the two entries be for nums = [10, 8]?","If 10 maps to 0, should a falsy check report it as absent?"],explanation:"Each distinct value has exactly one position, so a single map entry is sufficient. For n values and q queries the scan and the lookups take O(n + q) expected time. In the daily problem a replacement also has to update the map.",code:`function solve(nums, queries) {
    const positions = new Map();
    for (let i = 0; i < nums.length; i++) {
        positions.set(nums[i], i);
    }
    return queries.map(value => positions.get(value) ?? -1);
}`,pythonCode:`def solve(nums, queries):
    positions = {value: i for i, value in enumerate(nums)}
    return [positions.get(value, -1) for value in queries]`,englishPseudocode:{javascript:`FUNCTION look up value positions
    Record the index of each value in a map keyed by value
    FOR each query in order
        Record its mapped index or negative one if absent
    RETURN the collected indices`,python:`FUNCTION look up value positions
    Record the index of each value in a map keyed by value
    FOR each query in order
        Record its mapped index or negative one if absent
    RETURN the collected indices`},walkthrough:"Store 8 → 0, 3 → 1, and 9 → 2. The queries [3, 8, 5, 3] yield [1, 0, -1, 1]. The nullish fallback preserves the 0.",pythonWalkthrough:"Enumerating [8, 3, 9] builds three entries. The lookups for 3 and 8 return 1 and 0. The default for 5 is -1, and the last lookup returns 1 again.",timeComplexity:"O(n + q) expected",spaceComplexity:"O(n) auxiliary space, plus O(q) for the output",variables:{n:"number of distinct input values",q:"number of queries"},example:`nums = [8, 3, 9]
queries = [3, 8, 5, 3]
Output = [1, 0, -1, 1]`}],a=[{args:[[8,3,9],[3,8,5,3]],want:[1,0,-1,1]},{args:[[],[4]],want:[-1]},{args:[[5],[]],want:[]},{args:[[0],[0,2]],want:[0,-1]},{args:[[4,-1],[-1,4]],want:[1,0]}],t={descriptionMarkdown:e,designCheck:n,solutions:s,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as designCheck,s as solutions};
