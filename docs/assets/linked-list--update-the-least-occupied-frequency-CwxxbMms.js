const e=`A cache has minimum frequency minimum. A key was promoted from frequency old to old plus one. remaining is the number of keys still in the old bucket. Return the new minimum.

**Examples**

\`\`\`text
minimum = 2
old = 2
remaining = 0
Output = 3
\`\`\`

\`\`\`text
minimum = 2
old = 2
remaining = 1
Output = 2
\`\`\``,n=[{title:"Update the least occupied frequency",intuition:"The minimum changes only if its bucket was emptied. In that case the moving key guarantees a neighbor at the next frequency.",approach:"Check both the old frequency and the number of keys left before advancing the minimum.",hints:["What if another key was left in the old bucket?"],code:`function solve(minimum, old, remaining) {
    if (old === minimum && remaining === 0) return minimum + 1;
    return minimum;
}`,pythonCode:`def solve(minimum, old, remaining):
    if old == minimum and remaining == 0:
        return minimum + 1
    return minimum`,englishPseudocode:{javascript:`FUNCTION update the least occupied frequency
    If the promoted key emptied the current minimum bucket:
        Return the next frequency occupied by that key
    Otherwise return the old minimum`,python:`FUNCTION update the least occupied frequency
    If the promoted key emptied the current minimum bucket:
        Return the next frequency occupied by that key
    Otherwise return the old minimum`},walkthrough:`1. Minimum is 2. The only key in bucket 2 moves to bucket 3.
2. The old count is now zero and no bucket lies between 2 and 3.
3. Return 3.`,pythonWalkthrough:`1. Minimum is 2. The only key in bucket 2 moves to bucket 3.
2. The old count is now zero and no bucket lies between 2 and 3.
3. Return 3.`,explanation:"A nonempty old bucket still contains an eviction candidate. An empty higher bucket has no effect on the current minimum.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`minimum = 2
old = 2
remaining = 0
Output = 3`}],t=[{args:[2,2,0],want:3},{args:[2,2,1],want:2},{args:[2,4,0],want:2}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
