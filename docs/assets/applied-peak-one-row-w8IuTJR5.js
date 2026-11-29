const t="A nonempty row of nonnegative numbers gives block heights. Return the tallest height visible from the side.\n\n**Examples**\n\n```text\nrow = [1, 4, 2]\nOutput = 4\n```\n\n```text\nrow = [0]\nOutput = 0\n```",e=[{title:"Find the tallest stack in one row",intuition:"Looking along a row hides all stacks below the tallest height.",approach:"Start with the first height as the tallest. For each height in the row: Keep it if it is taller. Return the tallest height.",hints:["Only a larger height can change the answer."],code:`function solve(row) {
    let peak = row[0];
    for (const height of row) peak = Math.max(peak, height);
    return peak;
}`,pythonCode:`def solve(row):
    peak = row[0]
    for height in row:
        peak = max(peak, height)
    return peak`,englishPseudocode:{javascript:`FUNCTION Find the tallest stack in one row with row
    Start with the first height as the tallest.
    For each height in the row:
        Keep it if it is taller.
    Return the tallest height.`,python:`FUNCTION Find the tallest stack in one row with row
    Start with the first height as the tallest.
    For each height in the row:
        Keep it if it is taller.
    Return the tallest height.`},walkthrough:`1. The first height sets the peak to 1.
2. The height 4 raises the peak to 4.
3. Height 2 leaves it there. Return 4.`,pythonWalkthrough:`1. The first height sets the peak to 1.
2. The height 4 raises the peak to 4.
3. Height 2 leaves it there. Return 4.`,explanation:"Every height belongs to the same row summary.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of stacks in the row"},example:`row = [1, 4, 2]
Output = 4`}],h=[{args:[[1,4,2]],want:4},{args:[[0]],want:0}],n={descriptionMarkdown:t,solutions:e,cases:h};export{h as cases,n as default,t as descriptionMarkdown,e as solutions};
