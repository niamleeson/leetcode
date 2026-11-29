const e="Given sorted integers, compact a copy of the row in place so its prefix holds one copy of each distinct value. Return that prefix.\n\n**Examples**\n\n```text\nnums = [1, 1, 4]\nOutput = [1, 4]\n```\n\n```text\nnums = []\nOutput = []\n```",n=[{title:"Keep one unique copy with a write pointer",intuition:"The last kept value tells whether the next read value begins a new run.",approach:"Reserve the next free slot with a write pointer, writing only when a new distinct value arrives.",hints:["When a duplicate is read, which pointer should stay still?"],code:`function solve(nums) {
    const row = nums.slice();
    let used = 0;
    for (let read = 0; read < row.length; read++) {
        if (used === 0 || row[read] !== row[used - 1]) {
            row[used] = row[read];
            used++;
        }
    }
    return row.slice(0, used);
}`,pythonCode:`def solve(nums):
    row = nums.copy()
    used = 0
    for read in range(len(row)):
        if used == 0 or row[read] != row[used - 1]:
            row[used] = row[read]
            used += 1
    return row[:used]`,englishPseudocode:{javascript:`FUNCTION keep one unique copy with a write pointer
    Copy the row and leave its kept prefix empty
    For each value in reading order:
        If it differs from the last kept value or is the first:
            Write it in the first unused position in the prefix
            Grow the kept prefix by one
    Return only the kept prefix`,python:`FUNCTION keep one unique copy with a write pointer
    Copy the row and leave its kept prefix empty
    For each value in reading order:
        If it differs from the last kept value or is the first:
            Write it in the first unused position in the prefix
            Grow the kept prefix by one
    Return only the kept prefix`},walkthrough:`1. For [1, 1, 4], keep the first 1 in slot 0.
2. Skip the second 1.
3. Put 4 into slot 1.
4. The kept prefix now has length 2.
5. Return [1, 4].`,pythonWalkthrough:`1. For [1, 1, 4], keep the first 1 in slot 0.
2. Skip the second 1.
3. Put 4 into slot 1.
4. The kept prefix now has length 2.
5. Return [1, 4].`,explanation:"The write position never passes the read position. Unread values are safe from being overwritten.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"length of the row; space includes input and output copies"},example:`nums = [1, 1, 4]
Output = [1, 4]`}],t=[{args:[[1,1,4]],want:[1,4]},{args:[[]],want:[]},{args:[[-1,-1,0,5,5]],want:[-1,0,5]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
