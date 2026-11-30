const e=`All starts and ends at coordinate x have been processed. Given the previous skyline height and heights of buildings still active, return the key point [x,new height] only if the visible height changed. Otherwise return an empty list.

**Examples**

~~~text
x = 4
previous = 7
active = [3, 7]
Output = []
~~~

~~~text
x = 6
previous = 7
active = [3]
Output = [6, 3]
~~~`,t=[{args:[4,7,[3,7]],want:[]},{args:[6,7,[3]],want:[6,3]},{args:[9,3,[]],want:[9,0]}],n=[{title:"Decide whether a roofline changes at one coordinate",intuition:"Only the highest active roof is visible. Looking once after simultaneous events avoids an artificial drop and rise at the same coordinate.",approach:`Find the greatest active roof height, using zero for empty ground
If it equals the previous height, return no point
Otherwise return this coordinate and the new height`,hints:["What height remains when every building has ended?"],code:`function solve(x, previous, active) {
    let height = 0;
    for (const roof of active) height = Math.max(height, roof);
    if (height === previous) return [];
    return [x, height];
}`,pythonCode:`def solve(x, previous, active):
    height = max(active, default=0)
    if height == previous:
        return []
    return [x, height]`,englishPseudocode:{javascript:`FUNCTION decide whether a roofline changes at one coordinate
    Find the greatest active roof height, using zero for empty ground
    If it equals the previous height, return no point
    Otherwise return this coordinate and the new height`,python:`FUNCTION decide whether a roofline changes at one coordinate
    Find the greatest active roof height, using zero for empty ground
    If it equals the previous height, return no point
    Otherwise return this coordinate and the new height`},walkthrough:"At four one tall roof ends but another roof of height seven is active. The highest of three and seven is seven. The previous height was already seven, so emit no point.",pythonWalkthrough:"At four one tall roof ends but another roof of height seven is active. The highest of three and seven is seven. The previous height was already seven, so emit no point.",explanation:"Only the highest active roof is visible. Looking once after simultaneous events avoids an artificial drop and rise at the same coordinate. At four one tall roof ends but another roof of height seven is active. The highest of three and seven is seven. The previous height was already seven, so emit no point.",example:`x = 4
previous = 7
active = [3, 7]
Output = []`,timeComplexity:"O(A)",spaceComplexity:"O(1)",variables:{A:"number of active buildings"}}],i={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
