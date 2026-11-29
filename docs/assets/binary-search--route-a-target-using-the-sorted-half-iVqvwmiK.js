const t=`A distinct rotated search interval has already been checked for a midpoint match. Given its first, middle and last values, which half is sorted, and a different target, return "left" or "right" for the half that could still contain it.

**Examples**

\`\`\`text
first = 6
mid = 2
last = 5
sorted = "right"
target = 5
Output = "right"
\`\`\`

\`\`\`text
first = 6
mid = 2
last = 5
sorted = "right"
target = 7
Output = "left"
\`\`\``,e=[{title:"Route a target using the sorted half",intuition:"An ordered half contains only its endpoint range; it includes its outside endpoint and excludes the checked midpoint.",approach:"Test membership in the known sorted half. Choose the other half when that test fails.",hints:["Does a target equal to the last value belong to the sorted right half?"],code:`function solve(first, mid, last, sorted, target) {
    if (sorted === "left") {
        if (first <= target && target < mid) return "left";
        return "right";
    }
    if (mid < target && target <= last) return "right";
    return "left";
}`,pythonCode:`def solve(first, mid, last, sorted, target):
    if sorted == "left":
        if first <= target < mid:
            return "left"
        return "right"
    if mid < target <= last:
        return "right"
    return "left"`,englishPseudocode:{javascript:`FUNCTION route a target using the sorted half
    If the left half is sorted:
        Return left for targets from the first value up to the checked middle
        Otherwise return right
    If the right half is sorted:
        Return right for targets above the middle through the last value
        Otherwise return left`,python:`FUNCTION route a target using the sorted half
    If the left half is sorted:
        Return left for targets from the first value up to the checked middle
        Otherwise return right
    If the right half is sorted:
        Return right for targets above the middle through the last value
        Otherwise return left`},walkthrough:`1. In [6,7,1,2,3,4,5], the middle value is 2 and the right half is sorted.
2. Target 5 is greater than 2 and equals the final value, so it belongs to that right-hand range.
3. Return "right".`,pythonWalkthrough:`1. In [6,7,1,2,3,4,5], the middle value is 2 and the right half is sorted.
2. Target 5 is greater than 2 and equals the final value, so it belongs to that right-hand range.
3. Return "right".`,explanation:"The chosen half can still lack the target. This operation only rules out the other side.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 6
mid = 2
last = 5
sorted = "right"
target = 5
Output = "right"`}],r=[{args:[6,2,5,"right",5],want:"right"},{args:[6,2,5,"right",7],want:"left"},{args:[4,7,2,"left",4],want:"left"}],n={descriptionMarkdown:t,solutions:e,cases:r};export{r as cases,n as default,t as descriptionMarkdown,e as solutions};
