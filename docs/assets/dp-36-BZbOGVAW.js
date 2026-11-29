const t="Generate those two later answers recursively. Trace where the next call starts for each choice on [4, 5, 4].\n\n**Examples**\n\n```text\nhouses = [4, 5, 4]\nOutput = 8\n```\n\n```text\nhouses = []\nOutput = 0\n```\n\n```text\nhouses = [2, 1]\nOutput = 2\n```",e=[{title:"Rob any straight row with DFS",intuition:"At each index, solve the remaining row twice: once after skipping this house and once after taking it and leaving its neighbor untouched.",approach:"Ask smaller recursive calls for the skip and take continuations.",hints:["Can you make your one-house decision work when the two future totals are unknown?"],code:`function solve(houses) {
    function best(i) {
        if (i >= houses.length) {
            return 0;
        }
        const skip = best(i + 1);
        const take = houses[i] + best(i + 2);
        return Math.max(skip, take);
    }
    return best(0);
}`,pythonCode:`def solve(houses):
    def best(i):
        if i >= len(houses):
            return 0
        skip = best(i + 1)
        take = houses[i] + best(i + 2)
        return max(skip, take)
    return best(0)`,englishPseudocode:{javascript:`FUNCTION rob any straight row with dfs
    FUNCTION find the best total starting here
        If no houses remain, return zero
        For skipping, start the next call at the neighbor
        For taking, add this house and call from two places ahead
        Return the better total
    Start at the first house`,python:`FUNCTION rob any straight row with dfs
    FUNCTION find the best total starting here
        If no houses remain, return zero
        For skipping, start the next call at the neighbor
        For taking, add this house and call from two places ahead
        Return the better total
    Start at the first house`},walkthrough:`For [4, 5, 4], skipping the first means solving [5, 4]. At its final 4 the two empty continuations give skip 0 and take 4.
At 5 compare skipping for 4 with taking 5 and stopping. Return 5.
Taking the first 4 skips the 5. Its call on the final 4 returns 4 again.
Compare 5 with 4 + 4. Return 8.`,pythonWalkthrough:`For [4, 5, 4], skipping the first means solving [5, 4]. At its final 4 the two empty continuations give skip 0 and take 4.
At 5 compare skipping for 4 with taking 5 and stopping. Return 5.
Taking the first 4 skips the 5. Its call on the final 4 returns 4 again.
Compare 5 with 4 + 4. Return 8.`,explanation:"The call index increases on every move, so eventually each branch reaches the empty suffix.",timeComplexity:"O(2^N)",spaceComplexity:"O(N + 1)",variables:{N:"Number of houses."},example:`houses = [4, 5, 4]
Output = 8`}],n=[{args:[[4,5,4]],want:8},{args:[[]],want:0},{args:[[2,1]],want:2}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
