const n=`For a valid zero-based slot i in an array heap of length n, return [parent,left child,right child]. Use -1 for every missing relative.

**Examples**

\`\`\`text
n = 6
i = 2
Output = [0, 5, -1]
\`\`\`

\`\`\`text
n = 1
i = 0
Output = [-1, -1, -1]
\`\`\``,e=[{title:"Find a heap node’s relatives",intuition:"Level-order packing gives each parent two consecutive child slots.",approach:"Apply the usual zero-based parent and child formulas, then check the array length.",hints:["Children of the root are slots 1 and 2."],code:`function solve(n, i) {
    let parent = Math.floor((i - 1) / (2));
    let left = (2 * i) + 1;
    let right = left + 1;
    if (left >= n) {
        left = -1;
    }
    if (right >= n) {
        right = -1;
    }
    return [parent, left, right];
}`,pythonCode:`def solve(n, i):
    parent = (i-1) // 2
    left = 2*i+1
    right = left+1
    if left >= n:
        left = -1
    if right >= n:
        right = -1
    return [parent,left,right]`,englishPseudocode:{javascript:`FUNCTION locate neighboring heap slots
    Find the parent by undoing the child numbering
    Locate the two child slots for this parent
    Replace out-of-range children with missing markers
    Return parent and children`,python:`FUNCTION locate neighboring heap slots
    Find the parent by undoing the child numbering
    Locate the two child slots for this parent
    Replace out-of-range children with missing markers
    Return parent and children`},walkthrough:`1. With n = 6 and i = 2, the parent is slot 0.
2. The child slots would be 5 and 6.
3. Slot 6 is outside the heap, so return [0,5,-1].`,pythonWalkthrough:`1. With n = 6 and i = 2, the parent is slot 0.
2. The child slots would be 5 and 6.
3. Slot 6 is outside the heap, so return [0,5,-1].`,explanation:"The root has no parent. The child formulas also reveal when an interior node has only its left child.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 6
i = 2
Output = [0, 5, -1]`}],t=[{args:[6,2],want:[0,5,-1]},{args:[1,0],want:[-1,-1,-1]}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
