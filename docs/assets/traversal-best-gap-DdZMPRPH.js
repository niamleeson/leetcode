const e="A sequence of already measured distances arrives in order. Return the smallest distance. Assume the sequence is nonempty.\n\n**Examples**\n\n```text\ngaps = [4, 2, 3]\nOutput = 2\n```\n\n```text\ngaps = [5]\nOutput = 5\n```",t=[{title:"Keep the closest completed pair",intuition:"The latest measurement and the best measurement answer different questions. Save the best separately.",approach:"Use the first distance as the initial answer. Compare every later distance with it and retain the smallest.",hints:["After seeing a distance of one, can a later larger gap undo it?"],code:`function solve(gaps) {
    let best = gaps[0];
    for (const gap of gaps) {
        if (gap < best) best = gap;
    }
    return best;
}`,pythonCode:`def solve(gaps):
    best = gaps[0]
    for gap in gaps:
        if gap < best:
            best = gap
    return best`,englishPseudocode:{javascript:`FUNCTION keep the closest completed pair
    Keep the first distance as the best so far
    For every distance
        Replace the best when the new distance is smaller
    Return the smallest saved distance`,python:`FUNCTION keep the closest completed pair
    Keep the first distance as the best so far
    For every distance
        Replace the best when the new distance is smaller
    Return the smallest saved distance`},explanation:"Once a close pair has been found, a later, farther pair cannot invalidate it. Only an improvement changes the answer.",walkthrough:"For [4,2,3], begin at 4. Reading 4 changes nothing. Reading 2 replaces the best with 2. Reading 3 leaves it at 2.",pythonWalkthrough:"For [4,2,3], begin at 4. Reading 4 changes nothing. Reading 2 replaces the best with 2. Reading 3 leaves it at 2.",example:`gaps = [4, 2, 3]
Output = 2`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of measured gaps"}}],a=[{args:[[4,2,3]],want:2},{args:[[5]],want:5}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
