const e="Write solve(nums). Return the minimum length of a nonempty contiguous slice whose values in order occur at exactly one start. Occurrences may overlap. Both the input length and each positive integer are at most 100,000.\n\n**Examples**\n\n```text\nnums = [1, 2, 1, 2, 1]\nOutput = 3\n```\n\n```text\nnums = [3, 3, 3]\nOutput = 3\n```",n={question:"If a unique window ends at the last index, can you still make a longer unique window? What does that imply for a search over lengths?",answer:"When the window is shorter than the array, extend it on the left if it already touches the right edge. A second copy of the longer window would contain a second copy of the original at the same offset. Once one length works, all larger lengths work."},t=[{title:"Search for the shortest unique window",intuition:"Try one width at a time mentally. The full array always works. Once a width works, you can search for a smaller one. Saving exact IDs makes every width cheap to test.",approach:"Build a row of IDs for each power of two by combining adjacent halves. For a candidate length, count pairs of IDs covering the two ends and check for a frequency of one. Binary search for the first successful length.",hints:["If a sequence occurs once, extending that occurrence by one element at either valid end keeps it unique. What does that imply about the lengths worth testing?","Assign IDs to blocks of lengths 1, 2, 4, 8, and so on. Two blocks at the same level are equal exactly when their left-half IDs and right-half IDs match.","For a candidate length k, let len be the largest power of two at most k. Pair the block starting at i with the block starting at i + k - len, then count those pairs across all windows."],code:`function solve(nums) {
  const n = nums.length;
  const levels = [nums];
  for (let len = 2; len <= n; len *= 2) {
    const half = len / 2;
    const prev = levels[levels.length - 1];
    const ids = [];
    const map = new Map();
    for (let i = 0; i + len <= n; i++) {
      const left = prev[i];
      const right = prev[i + half];
      const key = \`\${left},\${right}\`;
      if (!map.has(key)) {
        map.set(key, map.size);
      }
      ids.push(map.get(key));
    }
    levels.push(ids);
  }
  function hasUnique(k) {
    const level = Math.floor(Math.log2(k));
    const len = 2 ** level;
    const ids = levels[level];
    const counts = new Map();
    for (let i = 0; i + k <= n; i++) {
      const left = ids[i];
      const right = ids[i + k - len];
      const key = \`\${left},\${right}\`;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    for (const count of counts.values()) {
      if (count === 1) return true;
    }
    return false;
  }
  let lo = 1;
  let hi = n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (hasUnique(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}`,pythonCode:`def solve(nums):
    n = len(nums)
    levels = [nums]
    width = 1
    while width * 2 <= n:
        previous = levels[-1]
        labels = {}
        row = []
        for start in range(n - 2 * width + 1):
            key = (previous[start], previous[start + width])
            if key not in labels:
                labels[key] = len(labels)
            row.append(labels[key])
        levels.append(row)
        width *= 2

    def has_unique(k):
        level = k.bit_length() - 1
        width = 1 << level
        ids = levels[level]
        counts = {}
        for start in range(n - k + 1):
            key = (ids[start], ids[start + k - width])
            counts[key] = counts.get(key, 0) + 1
        return 1 in counts.values()

    low, high = 1, n
    while low < high:
        mid = (low + high) // 2
        if has_unique(mid):
            high = mid
        else:
            low = mid + 1
    return low`,englishPseudocode:{javascript:`FUNCTION find the shortest unique window
    Use the input values as IDs for blocks of length one
    Repeatedly double the block length while it fits
        Use each ordered pair of half IDs to label the doubled block
        Save this row of labels
    Search lengths from one through the full array
        Test the middle length using the longest saved blocks that fit
        Count the pair of end labels for every window
        If any count equals one, lower the upper bound to the middle
        Otherwise move the lower bound past the middle
    Return the final lower bound`,python:`FUNCTION find the shortest unique window
    Use the input values as IDs for blocks of length one
    Repeatedly double the block length while it fits
        Use each ordered pair of half IDs to label the doubled block
        Save this row of labels
    Search lengths from one through the full array
        Test the middle length using the longest saved blocks that fit
        Count the pair of end labels for every window
        If any count equals one, lower the upper bound to the middle
        Otherwise move the lower bound past the middle
    Return the final lower bound`},walkthrough:`1. Start with [1, 2, 1, 2, 1]. The pairs get IDs [0, 1, 0, 1]. Doubling once more gives [0, 1] for length four.
2. Search lengths 1 to 5. For length 3, the end labels are (0, 1), (1, 0), (0, 1). The middle window is unique. Keep lengths 1 to 3.
3. For length 2, the IDs [0, 1, 0, 1] all repeat. Move the lower bound to 3.
4. Both bounds now equal 3. The winning window is [2, 1, 2].`,pythonWalkthrough:`1. Start with [1, 2, 1, 2, 1]. The pairs get IDs [0, 1, 0, 1]. Doubling once more gives [0, 1] for length four.
2. Search lengths 1 to 5. For length 3, the end labels are (0, 1), (1, 0), (0, 1). The middle window is unique. Keep lengths 1 to 3.
3. For length 2, the IDs [0, 1, 0, 1] all repeat. Move the lower bound to 3.
4. Both bounds now equal 3. The winning window is [2, 1, 2].`,explanation:"Each row takes linear work because a pair replaces a potentially long sequence. The two end blocks cover any candidate length without a gap. A unique window can grow at either available end, so a failed length rules out every smaller length too. Building the rows and testing logarithmically many lengths each take O(n log n) expected time.",timeComplexity:"O(n log n) expected",spaceComplexity:"O(n log n)",variables:{n:"number of input values"},example:`nums = [1, 2, 1, 2, 1]
Output = 3`}],o=[{args:[[1,2,1,2,1]],want:3},{args:[[3,3,3]],want:3},{args:[[1]],want:1},{args:[[10,23,10,1,23]],want:1},{args:[[3,4,3,4]],want:2},{args:[[1,2,1,2,1,2,1]],want:5},{args:[[1,11,11,1]],want:2},{args:[[7,7,7,7,7,7]],want:6}],l={descriptionMarkdown:e,designCheck:n,solutions:t,cases:o};export{o as cases,l as default,e as descriptionMarkdown,n as designCheck,t as solutions};
