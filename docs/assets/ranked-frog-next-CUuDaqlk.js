const n=`The frog stands at position pos after a jump of length k. Return the existing stone positions it could land on next, in increasing order. stones is a list of distinct positions.

**Examples**

~~~text
pos = 3
k = 2
stones = [0, 1, 3, 5, 6]
Output = [5, 6]
~~~

~~~text
pos = 1
k = 1
stones = [0, 1, 3]
Output = [3]
~~~`,e=[{args:[3,2,[0,1,3,5,6]],want:[5,6]},{args:[1,1,[0,1,3]],want:[3]},{args:[0,0,[0,2]],want:[]}],t=[{title:"List the next reachable stones after one jump",intuition:"A legal step changes the previous jump length by at most one and must still move forward onto a stone.",approach:`Index the stone positions
Try the previous jump shortened by one, unchanged and lengthened by one
    Keep the landing only if the jump is positive and a stone exists
Return the legal landings`,hints:["Starting with length one, is a zero-length move allowed?"],code:`function solve(pos, k, stones) {
    const land = new Set(stones);
    const out = [];
    for (const jump of [k - 1, k, k + 1]) {
        if (jump > 0 && land.has(pos + jump)) out.push(pos + jump);
    }
    return out;
}`,pythonCode:`def solve(pos, k, stones):
    land = set(stones)
    return [pos + jump for jump in (k - 1, k, k + 1) if jump > 0 and pos + jump in land]`,englishPseudocode:{javascript:`FUNCTION list the next reachable stones after one jump
    Index the stone positions
    Try the previous jump shortened by one, unchanged and lengthened by one
        Keep the landing only if the jump is positive and a stone exists
    Return the legal landings`,python:`FUNCTION list the next reachable stones after one jump
    Index the stone positions
    Try the previous jump shortened by one, unchanged and lengthened by one
        Keep the landing only if the jump is positive and a stone exists
    Return the legal landings`},walkthrough:"At three after a jump of two, try jumps of one, two and three. Four has no stone. Five and six both have stones. Return [5,6].",pythonWalkthrough:"At three after a jump of two, try jumps of one, two and three. Four has no stone. Five and six both have stones. Return [5,6].",explanation:"A legal step changes the previous jump length by at most one and must still move forward onto a stone. At three after a jump of two, try jumps of one, two and three. Four has no stone. Five and six both have stones. Return [5,6].",example:`pos = 3
k = 2
stones = [0, 1, 3, 5, 6]
Output = [5, 6]`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of stone positions"}}],o={descriptionMarkdown:n,cases:e,solutions:t};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
