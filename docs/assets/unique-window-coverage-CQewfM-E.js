const e=`Write solve(ids, width, k). Each entry of ids labels a block of width values, ordered by its starting index. Equal labels mean identical blocks. Given width ≤ k < 2 × width, return how many length-k windows occur exactly once. The original array contains at least k values.

**Examples**

\`\`\`text
ids = [0, 1, 0, 1]
width = 2
k = 3
Output = 1
\`\`\`

\`\`\`text
ids = [0, 0, 0]
width = 2
k = 3
Output = 0
\`\`\``,t={question:"To describe six consecutive values with two length-four blocks, how far apart should the two starts be?",answer:"Start the second block two places later. It ends at the sixth value and overlaps the first block in two places. Every value is covered."},n=[{title:"Count windows using two overlapping blocks",intuition:"A window can have an awkward length, such as six. The longest saved power of two that fits gives a left block and a right block long enough to meet in the middle.",approach:"Use k − width as the distance between starts. Count each ordered pair. Once all windows have been seen, count the keys with frequency one.",hints:["Anchor the second block at the right edge.","A third occurrence can change which keys are unique. Finish counting first."],code:`function solve(ids, width, k) {
    const offset = k - width;
    const counts = new Map();
    for (let i = 0; i + offset < ids.length; i++) {
        const key = ids[i] + "," + ids[i + offset];
        counts.set(key, (counts.get(key) || 0) + 1);
    }
    let unique = 0;
    for (const count of counts.values()) {
        if (count === 1) unique++;
    }
    return unique;
}`,pythonCode:`def solve(ids, width, k):
    offset = k - width
    counts = {}
    for i in range(len(ids) - offset):
        key = (ids[i], ids[i + offset])
        counts[key] = counts.get(key, 0) + 1
    return sum(count == 1 for count in counts.values())`,englishPseudocode:{javascript:`FUNCTION count unique windows
    Subtract the block width from the window length to find the offset
    For each valid start
        Count the ordered pair at the start and the shifted start
    Return the number of keys seen just once`,python:`FUNCTION count unique windows
    Subtract the block width from the window length to find the offset
    For each valid start
        Count the ordered pair at the start and the shifted start
    Return the number of keys seen just once`},walkthrough:`1. The labels [0, 1, 0, 1] can come from the pairs in [3, 7, 3, 7, 3].
2. A length-three window needs two length-two blocks one position apart. Read (0, 1), (1, 0), (0, 1).
3. The first pair repeats. Only (1, 0) is unique, describing [7, 3, 7]. Return 1.`,pythonWalkthrough:`1. The labels [0, 1, 0, 1] can come from the pairs in [3, 7, 3, 7, 3].
2. A length-three window needs two length-two blocks one position apart. Read (0, 1), (1, 0), (0, 1).
3. The first pair repeats. Only (1, 0) is unique, describing [7, 3, 7]. Return 1.`,explanation:"If the labels at both ends agree, every value in the window agrees because the blocks cover the whole window. When k equals width, the two labels coincide. A key counted twice still represents two occurrences even if their positions overlap.",timeComplexity:"O(n) expected",spaceComplexity:"O(n)",variables:{n:"number of labels"},example:`ids = [0, 1, 0, 1]
width = 2
k = 3
Output = 1`}],o=[{args:[[0,1,0,1],2,3],want:1},{args:[[0,0,0],2,3],want:0},{args:[[0,1,0,1],2,2],want:0},{args:[[1],1,1],want:1},{args:[[1,2,3,4],4,7],want:1},{args:[[0,1,2,0],2,2],want:2}],s={descriptionMarkdown:e,designCheck:t,solutions:n,cases:o};export{o as cases,s as default,e as descriptionMarkdown,t as designCheck,n as solutions};
