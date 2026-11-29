const e=`Each axis-aligned garden is [left, bottom, right, top] with its smaller coordinates first. Return the area covered by both gardens. All coordinates are integers from −100 to 100.

**Examples**

\`\`\`text
a = [0, 0, 4, 3]
b = [2, 1, 5, 4]
Output = 4
\`\`\`

\`\`\`text
a = [0, 0, 1, 1]
b = [1, 0, 2, 1]
Output = 0
\`\`\``,a=[{title:"Find the shared garden area",intuition:"The common garden is a rectangle whose sides are the overlaps of the two horizontal and two vertical stretches.",approach:"Find the overlap separately on the horizontal and vertical axes, then multiply their lengths.",hints:["What happens to the area if either overlap has zero length?"],code:`function solve(a, b) {
    const width = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]));
    const height = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    return width * height;
}`,pythonCode:`def solve(a, b):
    width = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    height = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    return width * height`,englishPseudocode:{javascript:`FUNCTION find the shared garden area
    Find the shared horizontal stretch, using zero for a gap
    Find the shared vertical stretch in the same way
    Return the area formed by those two lengths`,python:`FUNCTION find the shared garden area
    Find the shared horizontal stretch, using zero for a gap
    Find the shared vertical stretch in the same way
    Return the area formed by those two lengths`},walkthrough:`The horizontal spans [0, 4] and [2, 5] overlap from 2 to 4, width 2.
The vertical spans [0, 3] and [1, 4] overlap from 1 to 3, height 2.
The shared area is 4.`,pythonWalkthrough:`The horizontal spans [0, 4] and [2, 5] overlap from 2 to 4, width 2.
The vertical spans [0, 3] and [1, 4] overlap from 1 to 3, height 2.
The shared area is 4.`,explanation:"A gap on either axis makes one side zero, which also makes the shared area zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [0, 0, 4, 3]
b = [2, 1, 5, 4]
Output = 4`}],t=[{args:[[0,0,4,3],[2,1,5,4]],want:4},{args:[[0,0,1,1],[1,0,2,1]],want:0},{args:[[0,0,4,4],[1,1,2,2]],want:1}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
