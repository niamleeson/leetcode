const e=`All envelopes in this group have the same width. Order their heights so a strictly increasing subsequence of heights cannot use two envelopes from this group.

**Examples**

~~~text
heights = [3, 5, 4]
Output = [5, 4, 3]
~~~

~~~text
heights = [2, 2]
Output = [2, 2]
~~~`,t=[{args:[[3,5,4]],want:[5,4,3]},{args:[[2,2]],want:[2,2]},{args:[[]],want:[]}],s=[{title:"Order envelopes with one shared width",intuition:"Two envelopes of equal width cannot nest. A descending run of heights lets a strictly increasing subsequence pick at most one of them.",approach:`Order the heights from largest to smallest
Return that order for this equal-width group`,hints:["What happens if the shorter height is placed first?"],code:`function solve(heights) {
    return [...heights].sort((a, b) => b - a);
}`,pythonCode:`def solve(heights):
    return sorted(heights, reverse=True)`,englishPseudocode:{javascript:`FUNCTION order envelopes with one shared width
    Order the heights from largest to smallest
    Return that order for this equal-width group`,python:`FUNCTION order envelopes with one shared width
    Order the heights from largest to smallest
    Return that order for this equal-width group`},walkthrough:"With heights three, five and four at one width, sort them as five, four, three. Any pair selected in that order decreases, so it cannot appear in a strictly increasing sequence.",pythonWalkthrough:"With heights three, five and four at one width, sort them as five, four, three. Any pair selected in that order decreases, so it cannot appear in a strictly increasing sequence.",explanation:"Two envelopes of equal width cannot nest. A descending run of heights lets a strictly increasing subsequence pick at most one of them. With heights three, five and four at one width, sort them as five, four, three. Any pair selected in that order decreases, so it cannot appear in a strictly increasing sequence.",example:`heights = [3, 5, 4]
Output = [5, 4, 3]`,timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of envelopes of this width"}}],n={descriptionMarkdown:e,cases:t,solutions:s};export{t as cases,n as default,e as descriptionMarkdown,s as solutions};
