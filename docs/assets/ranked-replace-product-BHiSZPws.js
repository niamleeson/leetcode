const t=`An expression has value total and its last signed term is last. Append multiplication by factor. Return the new total and the new signed term without reevaluating earlier terms.

**Examples**

~~~text
total = 5
last = 3
factor = 4
Output = [14, 12]
~~~

~~~text
total = 3
last = -2
factor = 3
Output = [-1, -6]
~~~`,e=[{args:[5,3,4],want:[14,12]},{args:[3,-2,3],want:[-1,-6]},{args:[7,2,0],want:[5,0]}],n=[{title:"Extend the most recent term by multiplication",intuition:"Multiplication changes only the most recent signed term, which has already been included in the total once.",approach:`Remove the old last term from the total
Multiply that signed term by the new factor
Put the replacement in the total and retain it as the new last term`,hints:["Which contribution must be taken out before the longer product is added?"],code:`function solve(total, last, factor) {
    const product = last * factor;
    return [total - last + product, product];
}`,pythonCode:`def solve(total, last, factor):
    product = last * factor
    return [total - last + product, product]`,englishPseudocode:{javascript:`FUNCTION extend the most recent term by multiplication
    Remove the old last term from the total
    Multiply that signed term by the new factor
    Put the replacement in the total and retain it as the new last term`,python:`FUNCTION extend the most recent term by multiplication
    Remove the old last term from the total
    Multiply that signed term by the new factor
    Put the replacement in the total and retain it as the new last term`},walkthrough:"For 2+3 the total is five and the last term is three. Appending times four replaces three with twelve. The unchanged prefix contributes two, so return [14,12].",pythonWalkthrough:"For 2+3 the total is five and the last term is three. Appending times four replaces three with twelve. The unchanged prefix contributes two, so return [14,12].",explanation:"Multiplication changes only the most recent signed term, which has already been included in the total once. For 2+3 the total is five and the last term is three. Appending times four replaces three with twelve. The unchanged prefix contributes two, so return [14,12].",example:`total = 5
last = 3
factor = 4
Output = [14, 12]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
