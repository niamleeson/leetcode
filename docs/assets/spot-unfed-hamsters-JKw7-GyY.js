const e='Write `solve(row)`. In this exercise H is a hamster, B is a bucket already placed, and . is an empty cell. Return the zero-based indices of hamsters that have no bucket immediately to their left or right, in ascending order. The row does not wrap at its ends. An empty row gives [].\n\n**Examples**\n\n```text\nrow = "HBH.H"\nOutput = [4]\n```\n\n```text\nrow = "H..B.H"\nOutput = [0, 5]\n```',t=[{title:"Read coverage from adjacent buckets",intuition:"A single bucket has at most two neighbors. Testing those neighbors directly tells whether a hamster already has food.",approach:"Visit each hamster and inspect its in-bounds neighbors. Collect the index only if neither neighbor is B.",hints:["Which indices can feed the hamster at position zero?","Can the same B appear in the neighbor checks for two hamsters?"],code:`function solve(row) {
    const unfed = [];
    for (let i = 0; i < row.length; i++) {
        if (row[i] !== 'H') continue;
        const leftBucket = i > 0 && row[i - 1] === 'B';
        const rightBucket = i + 1 < row.length && row[i + 1] === 'B';
        if (!leftBucket && !rightBucket) unfed.push(i);
    }
    return unfed;
}`,pythonCode:`def solve(row):
    unfed = []
    for i, cell in enumerate(row):
        if cell != 'H':
            continue
        left_bucket = i > 0 and row[i - 1] == 'B'
        right_bucket = i + 1 < len(row) and row[i + 1] == 'B'
        if not left_bucket and not right_bucket:
            unfed.append(i)
    return unfed`,englishPseudocode:{javascript:`FUNCTION read coverage from adjacent buckets
    For each hamster, inspect the existing cells on either side.
    If both sides lack a bucket, append the hamster index.
    Return the collected indices.`,python:`FUNCTION read coverage from adjacent buckets
    For each hamster, inspect the existing cells on either side.
    If both sides lack a bucket, append the hamster index.
    Return the collected indices.`},walkthrough:"In HBH.H, B at 1 feeds H at 0 and H at 2. The hamster at 4 has an empty cell on its left and no cell on its right. Return [4].",pythonWalkthrough:"In HBH.H, B at 1 feeds H at 0 and H at 2. The hamster at 4 has an empty cell on its left and no cell on its right. Return [4].",explanation:"The two neighboring cells are exactly the possible feeding locations for a hamster. Testing their actual positions also handles the final cell and a singleton.",timeComplexity:"O(n)",spaceComplexity:"O(n) including the output",variables:{n:"number of cells"},example:`row = "HBH.H"
Output = [4]`}],n=[{args:["HBH.H"],want:[4]},{args:["H..B.H"],want:[0,5]},{args:["."],want:[]},{args:["BH"],want:[]},{args:["H"],want:[0]},{args:["HBH"],want:[]}],a={question:"Does a bucket at the last position of H..B feed the first hamster?",answer:"No. The first hamster can only use a bucket at position 1. The two ends are separate."},s={descriptionMarkdown:e,solutions:t,cases:n,designCheck:a};export{n as cases,s as default,e as descriptionMarkdown,a as designCheck,t as solutions};
