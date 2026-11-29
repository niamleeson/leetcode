const e=`Keep the input order but allow a gap. List the strictly increasing selections that end at 2 in [1, 3, 2].

The array is nonempty. List selections by input position, keeping distinct position choices even when values match.

**Examples**

\`\`\`text
nums = [1, 3, 2]
Output = [[2], [1, 2]]
\`\`\`

\`\`\`text
nums = [4]
Output = [[4]]
\`\`\`

\`\`\`text
nums = [1, 2, 3]
Output = [[3], [1, 3], [2, 3], [1, 2, 3]]
\`\`\``,n=[{title:"Skip one value",intuition:"Keep prefix selections that can still end in the required final value. Each earlier position may be skipped or appended after a smaller value.",approach:"Build eligible prefixes before the final position. For each accepted value, extend copies of the prefixes it can follow.",hints:["Which earlier values could legally appear before the required ending?"],code:`function solve(nums) {
    const last = nums[nums.length - 1];
    const paths = [[]];
    for (let i = 0; i < nums.length - 1; i++) {
        const value = nums[i];
        const added = [];
        for (const path of paths) {
            const increases = path.length === 0 || path[path.length - 1] < value;
            if (increases && value < last) added.push([...path, value]);
        }
        for (const path of added) paths.push(path);
    }
    return paths.map(path => [...path, last]);
}`,pythonCode:`def solve(nums):
    last = nums[-1]
    paths = [[]]
    for i in range(len(nums) - 1):
        value = nums[i]
        added = []
        for path in paths:
            if (len(path) == 0 or path[-1] < value) and value < last:
                added.append(path + [value])
        paths.extend(added)
    return [path + [last] for path in paths]`,englishPseudocode:{javascript:`FUNCTION list increasing selections ending at the final value
    Start with an empty prefix as a possible selection
    For each earlier value:
        Keep the existing selections to represent skipping it
        Make an extended copy wherever the value increases the selection and stays below the final value
    Append the final value to every surviving prefix
    Return the selections`,python:`FUNCTION list increasing selections ending at the final value
    Start with an empty prefix as a possible selection
    For each earlier value:
        Keep the existing selections to represent skipping it
        Make an extended copy wherever the value increases the selection and stays below the final value
    Append the final value to every surviving prefix
    Return the selections`},walkthrough:`1. Start with the empty prefix [].
2. Value 1 can precede the required 2. Keep [] and add [1].
3. Value 3 cannot precede 2. The prefixes stay unchanged.
4. Append 2 to each prefix. Return [[2],[1,2]].`,pythonWalkthrough:`1. Start with the empty prefix [].
2. Value 1 can precede the required 2. Keep [] and add [1].
3. Value 3 cannot precede 2. The prefixes stay unchanged.
4. Append 2 to each prefix. Return [[2],[1,2]].`,explanation:"Keep the old prefixes as well as the extended ones to allow skipping the current position. The empty prefix gives the valid singleton ending.",timeComplexity:"O(N × 2^N)",spaceComplexity:"O(N × 2^N)",variables:{N:"Number of input values."},example:`nums = [1, 3, 2]
Output = [[2], [1, 2]]`}],t=[{args:[[1,3,2]],want:[[2],[1,2]]},{args:[[4]],want:[[4]]},{args:[[1,2,3]],want:[[3],[1,3],[2,3],[1,2,3]]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
