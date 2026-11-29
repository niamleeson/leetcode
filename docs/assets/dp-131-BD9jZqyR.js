const t=`Count ways “aaa” can form “aa”. Separate selections that use the last source letter from those that skip it.

source and target are short words in this plain recursive version. Each source position may be selected at most once.

**Examples**

\`\`\`text
source = "aaa"
target = "aa"
Output = 3
\`\`\`

\`\`\`text
source = "aba"
target = "aa"
Output = 1
\`\`\`

\`\`\`text
source = ""
target = ""
Output = 1
\`\`\``,e=[{title:"Use or skip a matching letter",intuition:"Every matching selection either uses the final source position or skips it. These disjoint choices explain why a match adds two counts.",approach:"Branch on skipping the final source letter, then also using it when it matches the final target letter.",hints:["Split selections by whether they use the last source position."],code:`function solve(source, target) {
    function count(i, j) {
        if (j === 0) {
            return 1;
        }
        if (i === 0) {
            return 0;
        }
        let ways = count(i - 1, j);
        if (source[i - 1] === target[j - 1]) {
            ways += count(i - 1, j - 1);
        }
        return ways;
    }
    return count(source.length, target.length);
}`,pythonCode:`def solve(source, target):
    def count(i, j):
        if j == 0:
            return 1
        if i == 0:
            return 0
        ways = count(i-1, j)
        if source[i-1] == target[j-1]:
            ways += count(i-1, j-1)
        return ways

    return count(len(source), len(target))`,englishPseudocode:{javascript:`FUNCTION count selections for a target prefix
    FUNCTION count using the given source and target prefix lengths
        An empty target has one selection
        A nonempty target with no source letters has zero
        Count selections skipping the last source position
        If the last letters match, add selections that use this position for the final target letter
        Return the combined count
    Run the count on both complete words`,python:`FUNCTION count selections for a target prefix
    FUNCTION count using the given source and target prefix lengths
        An empty target has one selection
        A nonempty target with no source letters has zero
        Count selections skipping the last source position
        If the last letters match, add selections that use this position for the final target letter
        Return the combined count
    Run the count on both complete words`},walkthrough:`1. For aaa and aa, skipping the final a leaves aa forming aa in one way: positions [0,1].
2. Using the final a as the second match lets either position 0 or 1 supply the first a, giving [0,2] or [1,2].
3. The branches are disjoint. Return 1+2=3.`,pythonWalkthrough:`1. For aaa and aa, skipping the final a leaves aa forming aa in one way: positions [0,1].
2. Using the final a as the second match lets either position 0 or 1 supply the first a, giving [0,2] or [1,2].
3. The branches are disjoint. Return 1+2=3.`,explanation:"Running out of target letters succeeds exactly once. Running out of source letters with a nonempty target leaves no selection.",timeComplexity:"O(2^N)",spaceComplexity:"O(N)",variables:{N:"Length of the source word."},example:`source = "aaa"
target = "aa"
Output = 3`}],n=[{args:["aaa","aa"],want:3},{args:["aba","aa"],want:1},{args:["",""],want:1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
