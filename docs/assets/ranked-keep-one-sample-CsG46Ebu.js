const e=`You currently retain old. An eligible value arrives as the kth eligible item. A uniform draw in the inclusive range 1 through k is supplied. Choose the new value only on draw one and return the retained value.

**Examples**

~~~text
old = 7
value = 12
draw = 1
Output = 12
~~~

~~~text
old = 7
value = 12
draw = 3
Output = 7
~~~`,t=[{args:[7,12,1],want:12},{args:[7,12,3],want:7},{args:[null,5,1],want:5}],n=[{title:"Update a reservoir on one eligible arrival",intuition:"Exactly one of the k equally likely draw results replaces the old item. The previous items share the remaining probability.",approach:`If the uniform draw is one, retain the new item
Otherwise retain the previous sample`,hints:["What happens on the very first eligible arrival?"],code:`function solve(old, value, draw) {
    if (draw === 1) return value;
    return old;
}`,pythonCode:`def solve(old, value, draw):
    if draw == 1:
        return value
    return old`,englishPseudocode:{javascript:`FUNCTION update a reservoir on one eligible arrival
    If the uniform draw is one, retain the new item
    Otherwise retain the previous sample`,python:`FUNCTION update a reservoir on one eligible arrival
    If the uniform draw is one, retain the new item
    Otherwise retain the previous sample`},walkthrough:"Suppose the third eligible item is twelve and the sample is seven. The draw is one, so replace seven with twelve. Draws two and three would both keep seven.",pythonWalkthrough:"Suppose the third eligible item is twelve and the sample is seven. The draw is one, so replace seven with twelve. Draws two and three would both keep seven.",explanation:"Exactly one of the k equally likely draw results replaces the old item. The previous items share the remaining probability. Suppose the third eligible item is twelve and the sample is seven. The draw is one, so replace seven with twelve. Draws two and three would both keep seven.",example:`old = 7
value = 12
draw = 1
Output = 12`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
