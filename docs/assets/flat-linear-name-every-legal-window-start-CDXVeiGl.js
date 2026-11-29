const t=`Return the valid start positions of all width-sized windows in a row of n slots. Width is positive and may exceed n.

**Examples**

\`\`\`text
n = 6
width = 4
Output = [0, 1, 2]
\`\`\`

\`\`\`text
n = 2
width = 3
Output = []
\`\`\``,n=[{title:"Name every legal window start",intuition:"A start is legal only if there is room for all remaining slots.",approach:"Start at position zero. Visit starts through the last one whose window fits. Return the visited positions.",hints:["What is the last start that still leaves exactly width entries?"],code:`function solve(n, width) {
    const starts = [];
    for (let left = 0; left < n - width + 1; left++) {
        starts.push(left);
    }
    return starts;
}`,pythonCode:`def solve(n, width):
    starts = []
    for left in range(n - width + 1):
        starts.append(left)
    return starts`,englishPseudocode:{javascript:`FUNCTION name every legal window start
    Start at position zero
    Visit starts through the last one whose window fits
    Return the visited positions`,python:`FUNCTION name every legal window start
    Start at position zero
    Visit starts through the last one whose window fits
    Return the visited positions`},walkthrough:`1. For six slots and width 4, windows may begin at 0, 1 and 2.
2. Starting at 3 would need a seventh slot.
3. Return [0,1,2].`,pythonWalkthrough:`1. For six slots and width 4, windows may begin at 0, 1 and 2.
2. Starting at 3 would need a seventh slot.
3. Return [0,1,2].`,explanation:"A start equal to n minus width is legal because its final entry is the last slot.",timeComplexity:"O(W + 1)",spaceComplexity:"O(W)",variables:{W:"number of legal starts returned"},example:`n = 6
width = 4
Output = [0, 1, 2]`}],e=[{args:[6,4],want:[0,1,2]},{args:[2,3],want:[]},{args:[2,2],want:[0]}],s={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,s as default,t as descriptionMarkdown,n as solutions};
