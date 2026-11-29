const e="bars is a nonempty row of positive, nondecreasing heights, so every index is still pending. Imagine a zero just after the final slot. Pop all indices and return the rectangle area calculated for each pop, newest first.\n\n**Examples**\n\n```text\nbars = [2, 2]\nOutput = [2, 4]\n```\n\n```text\nbars = [1, 3, 4]\nOutput = [4, 6, 3]\n```\n\n```text\nbars = [5]\nOutput = [5]\n```",t=[{title:"Close the last histogram bars at the right edge",intuition:"An imaginary zero is strictly lower than every positive pending bar, so a final flush gives those bars their missing right boundary.",approach:"Use the array length as a virtual sentinel position and repeatedly apply the one-pop width calculation.",hints:["Keep equal-height indices in the stack until a strictly shorter bar appears."],code:`function solve(bars) {
    let stack = [];
    for (let i = 0; i < bars.length; i++) {
        stack.push(i);
    }
    let areas = [];
    let right = bars.length;
    while (stack.length > 0) {
        let bar = stack.pop();
        let left = -1;
        if (stack.length > 0) {
            left = stack.at(-1);
        }
        areas.push(bars[bar] * ((right - left) - 1));
    }
    return areas;
}`,pythonCode:`def solve(bars):
    stack = []
    for i in range(len(bars)):
        stack.append(i)
    areas = []
    right = len(bars)
    while len(stack) > 0:
        bar = stack.pop()
        left = -1
        if len(stack) > 0:
            left = stack[-1]
        areas.append(bars[bar]*(right-left-1))
    return areas`,englishPseudocode:{javascript:`FUNCTION flush pending histogram bars
    Place the still-waiting bar indices on the stack in order
    Use the first position after the histogram as a final lower boundary
    Until the stack is empty:
        Pop one bar and read the new top as its left edge, or use a virtual left edge
        Record the area between those edges at the popped height
    Return all areas in pop order`,python:`FUNCTION flush pending histogram bars
    Place the still-waiting bar indices on the stack in order
    Use the first position after the histogram as a final lower boundary
    Until the stack is empty:
        Pop one bar and read the new top as its left edge, or use a virtual left edge
        Record the area between those edges at the popped height
    Return all areas in pop order`},walkthrough:`1. Heights [2,2] finish with indices 0 and 1 pending. Imagine zero at index 2.
2. Pop index 1. With left edge 0, width is 1 and area 2.
3. Pop index 0. With left edge −1, width is 2 and area 4. Return [2,4].`,pythonWalkthrough:`1. Heights [2,2] finish with indices 0 and 1 pending. Imagine zero at index 2.
2. Pop index 1. With left edge 0, width is 1 and area 2.
3. Pop index 0. With left edge −1, width is 2 and area 4. Return [2,4].`,explanation:"The younger of two equal bars can receive a narrower area first. The oldest equal bar eventually spans the full equal run, preserving the correct maximum.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of pending histogram bars."},example:`bars = [2, 2]
Output = [2, 4]`}],a=[{args:[[2,2]],want:[2,4]},{args:[[1,3,4]],want:[4,6,3]},{args:[[5]],want:[5]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
