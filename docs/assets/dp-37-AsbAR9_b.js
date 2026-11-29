const e="Run the same DFS on four houses and cache each suffix answer by its starting house.\n\n**Examples**\n\n```text\nhouses = [4, 5, 4, 1]\nOutput = 8\n```\n\n```text\nhouses = []\nOutput = 0\n```\n\n```text\nhouses = [1, 3, 1]\nOutput = 3\n```",t=[{title:"Save the best from each house",intuition:"Two paths starting at the same house face identical remaining choices. Cache each suffix result using its first index.",approach:"Save a suffix total using its starting index.",hints:["Which single fact identifies an unfinished stretch of houses?"],code:`function solve(houses) {
    const memo = {};
    function best(i) {
        if (i >= houses.length) {
            return 0;
        }
        if (Object.hasOwn(memo, i)) {
            return memo[i];
        }
        const skip = best(i + 1);
        const take = houses[i] + best(i + 2);
        memo[i] = Math.max(skip, take);
        return memo[i];
    }
    return best(0);
}`,pythonCode:`def solve(houses):
    memo = {}
    def best(i):
        if i >= len(houses):
            return 0
        if i in memo:
            return memo[i]
        skip = best(i + 1)
        take = houses[i] + best(i + 2)
        memo[i] = max(skip, take)
        return memo[i]
    return best(0)`,englishPseudocode:{javascript:`FUNCTION save the best from each house
    Start with no saved house totals
    FUNCTION find the best from this house
        If past the end, return zero
        If this house has a saved total, reuse it
        Compare skipping one house with taking this house and skipping its neighbor
        Save and return the larger total
    Start at the first house`,python:`FUNCTION save the best from each house
    Start with no saved house totals
    FUNCTION find the best from this house
        If past the end, return zero
        If this house has a saved total, reuse it
        Compare skipping one house with taking this house and skipping its neighbor
        Save and return the larger total
    Start at the first house`},walkthrough:`For [4, 5, 4, 1], skip downward to the last 1. Its two continuations are empty, so save 1.
At the preceding 4, skip for 1 or take 4. Save 4.
At 5, skip for 4 or take 5 plus the saved last 1. Save 6.
At the first 4, skip for 6 or take 4 plus the saved 4. Save and return 8.`,pythonWalkthrough:`For [4, 5, 4, 1], skip downward to the last 1. Its two continuations are empty, so save 1.
At the preceding 4, skip for 1 or take 4. Save 4.
At 5, skip for 4 or take 5 plus the saved last 1. Save 6.
At the first 4, skip for 6 or take 4 plus the saved 4. Save and return 8.`,explanation:"Caching avoids expanding all the different histories that arrive at that same suffix.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of houses."},example:`houses = [4, 5, 4, 1]
Output = 8`}],s=[{args:[[4,5,4,1]],want:8},{args:[[]],want:0},{args:[[1,3,1]],want:3}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
