const e="Start beyond the last house with zero. Work backward so both suffix totals a decision needs are available.\n\n**Examples**\n\n```text\nhouses = [4, 5, 4]\nOutput = 8\n```\n\n```text\nhouses = []\nOutput = 0\n```",t=[{title:"Fill the houses from right to left",intuition:"A take-or-skip decision reads answers to its right. Filling from the last house backward makes both answers available.",approach:"Compute suffix answers backward from two supplied zeros past the end.",hints:["Which side of the current house holds both answers it needs?"],code:`function solve(houses) {
    const best = Array(houses.length + 2).fill(0);
    for (let i = houses.length - 1; i >= 0; i--) {
        const skip = best[i + 1];
        const take = houses[i] + best[i + 2];
        best[i] = Math.max(skip, take);
    }
    return best[0];
}`,pythonCode:`def solve(houses):
    best = [0] * (len(houses) + 2)
    for i in range(len(houses) - 1, -1, -1):
        skip = best[i + 1]
        take = houses[i] + best[i + 2]
        best[i] = max(skip, take)
    return best[0]`,englishPseudocode:{javascript:`FUNCTION fill the houses from right to left
    Give positions beyond the row a total of zero
    For each house moving right to left:
        Compare skipping to the next house with taking and moving two ahead
        Save the better suffix total
    Return the answer at the first house`,python:`FUNCTION fill the houses from right to left
    Give positions beyond the row a total of zero
    For each house moving right to left:
        Compare skipping to the next house with taking and moving two ahead
        Save the better suffix total
    Return the answer at the first house`},walkthrough:`Start beyond [4, 5, 4] with two zeros.
Last house: compare 0 with 4 + 0 and save 4.
Middle: compare 4 with 5 + 0 and save 5.
First: compare 5 with 4 + 4. Save and return 8.`,pythonWalkthrough:`Start beyond [4, 5, 4] with two zeros.
Last house: compare 0 with 4 + 0 and save 4.
Middle: compare 4 with 5 + 0 and save 5.
First: compare 5 with 4 + 4. Save and return 8.`,explanation:"The saved value at the first house covers the whole row.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of houses."},example:`houses = [4, 5, 4]
Output = 8`}],s=[{args:[[4,5,4]],want:8},{args:[[]],want:0}],o={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,o as default,e as descriptionMarkdown,t as solutions};
