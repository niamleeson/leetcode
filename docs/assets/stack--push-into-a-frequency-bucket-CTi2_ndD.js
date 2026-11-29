const e=`Nonnegative integer labels index a counts array. Bucket f records, in order, which values reached frequency f at a push. Bucket zero is empty and the list currently ends at the highest frequency reached. Given this consistent state and one value with a slot in counts, perform one push and return [counts, buckets].

**Examples**

\`\`\`text
counts = [1, 2]
buckets = [[], [0, 1], [1]]
value = 0
Output = [[2, 2], [[], [0, 1], [1, 0]]]
\`\`\`

\`\`\`text
counts = [2]
buckets = [[], [0], [0]]
value = 0
Output = [[3], [[], [0], [0], [0]]]
\`\`\`

\`\`\`text
counts = [0, 0]
buckets = [[]]
value = 1
Output = [[0, 1], [[], [1]]]
\`\`\``,n=[{title:"Push into a frequency bucket",intuition:"Each new occurrence earns one entry in the bucket for its new frequency. Its earlier entries remain in their original buckets in case future pops lower its frequency.",approach:"Increase the value’s count. Append it to the bucket for that new count, creating the bucket when this push reaches a new maximum frequency.",hints:["Which bucket corresponds to the pushed value after its count goes up?"],code:`function solve(counts, buckets, value) {
    counts[value] += 1;
    const frequency = counts[value];
    if (frequency === buckets.length) {
        buckets.push([]);
    }
    buckets[frequency].push(value);
    return [counts, buckets];
}`,pythonCode:`def solve(counts, buckets, value):
    counts[value] += 1
    frequency = counts[value]
    if frequency == len(buckets):
        buckets.append([])
    buckets[frequency].append(value)
    return [counts, buckets]`,englishPseudocode:{javascript:`FUNCTION push into a frequency bucket
    Record one more occurrence of the pushed value
    Read its new frequency
    If this frequency needs a new bucket:
        Open an empty bucket at that level
    Append the value to the back of its new frequency bucket
    Return the updated counts and buckets`,python:`FUNCTION push into a frequency bucket
    Record one more occurrence of the pushed value
    Read its new frequency
    If this frequency needs a new bucket:
        Open an empty bucket at that level
    Append the value to the back of its new frequency bucket
    Return the updated counts and buckets`},walkthrough:`Counts [1, 2] mean value 0 appeared once and value 1 twice. Buckets are [[], [0, 1], [1]].
Push 0. Its frequency rises from 1 to 2. Bucket 2 already exists and holds [1].
Append 0 to that bucket, giving [1, 0]. The copy of 0 in bucket 1 stays.
Return [[2, 2], [[], [0, 1], [1, 0]]]. The next pop would select 0 because it reached frequency 2 most recently.`,pythonWalkthrough:`Counts [1, 2] mean value 0 appeared once and value 1 twice. Buckets are [[], [0, 1], [1]].
Push 0. Its frequency rises from 1 to 2. Bucket 2 already exists and holds [1].
Append 0 to that bucket, giving [1, 0]. The copy of 0 in bucket 1 stays.
Return [[2, 2], [[], [0, 1], [1, 0]]]. The next pop would select 0 because it reached frequency 2 most recently.`,explanation:"A push can create at most one higher frequency. Keeping an entry for each attained level gives each frequency its own recency order and lets a later pop expose the preceding entry. The arrays are updated in place; appending takes amortized constant time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`counts = [1, 2]
buckets = [[], [0, 1], [1]]
value = 0
Output = [[2, 2], [[], [0, 1], [1, 0]]]`}],t=[{args:[[1,2],[[],[0,1],[1]],0],want:[[2,2],[[],[0,1],[1,0]]]},{args:[[2],[[],[0],[0]],0],want:[[3],[[],[0],[0],[0]]]},{args:[[0,0],[[]],1],want:[[0,1],[[],[1]]]}],u={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,u as default,e as descriptionMarkdown,n as solutions};
