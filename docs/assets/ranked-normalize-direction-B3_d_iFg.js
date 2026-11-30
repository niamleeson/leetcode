const e=`For a nonzero integer displacement dx,dy, return the reduced direction [dx,dy]. Opposite signs on both components describe the same undirected line. Make the first nonzero component positive.

**Examples**

~~~text
dx = -4
dy = 6
Output = [2, -3]
~~~

~~~text
dx = 0
dy = -5
Output = [0, 1]
~~~`,n=[{args:[-4,6],want:[2,-3]},{args:[0,-5],want:[0,1]},{args:[3,0],want:[1,0]}],t=[{title:"Give collinear displacements the same key",intuition:"A slope key must disregard both the distance traveled and the direction in which the same line was traversed.",approach:`Find the greatest common divisor of the component magnitudes
Reduce both components by it
If the first nonzero component is negative, flip both signs
Return the normalized pair`,hints:["Why should (-4,6) and (2,-3) share a key?"],code:`function solve(dx, dy) {
    let a = Math.abs(dx), b = Math.abs(dy);
    while (b !== 0) [a, b] = [b, a % b];
    const sign = dx < 0 || (dx === 0 && dy < 0) ? -1 : 1;
    return [sign * dx / a || 0, sign * dy / a || 0];
}`,pythonCode:`def solve(dx, dy):
    from math import gcd
    scale = gcd(dx, dy)
    sign = -1 if dx < 0 or (dx == 0 and dy < 0) else 1
    return [sign * dx // scale, sign * dy // scale]`,englishPseudocode:{javascript:`FUNCTION give collinear displacements the same key
    Find the greatest common divisor of the component magnitudes
    Reduce both components by it
    If the first nonzero component is negative, flip both signs
    Return the normalized pair`,python:`FUNCTION give collinear displacements the same key
    Find the greatest common divisor of the component magnitudes
    Reduce both components by it
    If the first nonzero component is negative, flip both signs
    Return the normalized pair`},walkthrough:"For minus four and six, the common divisor is two. Reducing gives minus two and three. Flip both signs so the first component is positive, giving [2,-3].",pythonWalkthrough:"For minus four and six, the common divisor is two. Reducing gives minus two and three. Flip both signs so the first component is positive, giving [2,-3].",explanation:"A slope key must disregard both the distance traveled and the direction in which the same line was traversed. For minus four and six, the common divisor is two. Reducing gives minus two and three. Flip both signs so the first component is positive, giving [2,-3].",example:`dx = -4
dy = 6
Output = [2, -3]`,timeComplexity:"O(log M)",spaceComplexity:"O(1)",variables:{M:"larger magnitude of the two displacement components"}}],i={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
