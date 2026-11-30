const t=`For one fixed right endpoint, big starts give at most K distinct values and small starts give at most K minus one. Return the number of starts that give exactly K.

**Examples**

~~~text
big = 5
small = 2
Output = 3
~~~

~~~text
big = 3
small = 3
Output = 0
~~~`,e=[{args:[5,2],want:3},{args:[3,3],want:0},{args:[1,0],want:1}],a=[{title:"Count starts with exactly K distinct values",intuition:"All starts in the smaller set are also in the larger set. The difference contains exactly the starts that introduce the Kth distinct value.",approach:`Begin with every start allowed by the larger limit
Remove the starts already allowed under the smaller limit
Return how many remain`,hints:["Which starts get counted by both totals?"],code:`function solve(big, small) {
    return big - small;
}`,pythonCode:`def solve(big, small):
    return big - small`,englishPseudocode:{javascript:`FUNCTION count starts with exactly K distinct values
    Begin with every start allowed by the larger limit
    Remove the starts already allowed under the smaller limit
    Return how many remain`,python:`FUNCTION count starts with exactly K distinct values
    Begin with every start allowed by the larger limit
    Remove the starts already allowed under the smaller limit
    Return how many remain`},walkthrough:"Five starts have at most two distinct values. Two of the five already have at most one. Removing those two leaves three with exactly two.",pythonWalkthrough:"Five starts have at most two distinct values. Two of the five already have at most one. Removing those two leaves three with exactly two.",explanation:"All starts in the smaller set are also in the larger set. The difference contains exactly the starts that introduce the Kth distinct value. Five starts have at most two distinct values. Two of the five already have at most one. Removing those two leaves three with exactly two.",example:`big = 5
small = 2
Output = 3`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],s={descriptionMarkdown:t,cases:e,solutions:a};export{e as cases,s as default,t as descriptionMarkdown,a as solutions};
