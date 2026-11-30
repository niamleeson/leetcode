const t=`At position i a close matches the last opening. The stack after popping still contains an index boundary: either the most recent unmatched position or the sentinel -1. Return the length of the valid suffix ending at i.

**Examples**

~~~text
i = 3
boundary = -1
Output = 4
~~~

~~~text
i = 5
boundary = 1
Output = 4
~~~`,e=[{args:[3,-1],want:4},{args:[5,1],want:4},{args:[7,3],want:4}],n=[{title:"Measure a valid suffix after closing a pair",intuition:"The valid characters begin immediately after the last unmatched index. The boundary itself is excluded.",approach:`Start the suffix immediately after the unmatched boundary
Count all positions from that start through the current closing bracket`,hints:["If there is no unmatched character, which position does a boundary of minus one place first?"],code:`function solve(i, boundary) {
    return i - boundary;
}`,pythonCode:`def solve(i, boundary):
    return i - boundary`,englishPseudocode:{javascript:`FUNCTION measure a valid suffix after closing a pair
    Start the suffix immediately after the unmatched boundary
    Count all positions from that start through the current closing bracket`,python:`FUNCTION measure a valid suffix after closing a pair
    Start the suffix immediately after the unmatched boundary
    Count all positions from that start through the current closing bracket`},walkthrough:"For (()) the last close is at three. After matching its opening the only boundary is minus one. Count positions zero, one, two and three. Return four.",pythonWalkthrough:"For (()) the last close is at three. After matching its opening the only boundary is minus one. Count positions zero, one, two and three. Return four.",explanation:"The valid characters begin immediately after the last unmatched index. The boundary itself is excluded. For (()) the last close is at three. After matching its opening the only boundary is minus one. Count positions zero, one, two and three. Return four.",example:`i = 3
boundary = -1
Output = 4`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],a={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
