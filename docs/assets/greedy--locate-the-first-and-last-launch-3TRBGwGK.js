const t=`You are landing at index i and must have jumped forward between short and long positions, inclusive. Indices begin at zero. Return the first and last possible launch indices as a pair, or an empty list if no such launch exists. Assume 1 ≤ short ≤ long.

**Examples**

\`\`\`text
i = 3
short = 2
long = 5
Output = [0, 1]
\`\`\`

\`\`\`text
i = 1
short = 2
long = 5
Output = []
\`\`\`

\`\`\`text
i = 8
short = 2
long = 5
Output = [3, 6]
\`\`\``,n=[{title:"Locate the first and last launch",intuition:"The longest jump starts farthest back. The shortest jump starts closest to the landing.",approach:"Work backward from the landing using the two legal distances. Clip the earlier launch to the beginning of the board.",hints:["If even the closest launch lies before zero, is there any legal launch?"],code:`function solve(i, short, long) {
    const last = i - short;
    if (last < 0) return [];
    const first = Math.max(0, i - long);
    return [first, last];
}`,pythonCode:`def solve(i, short, long):
    last = i - short
    if last < 0:
        return []
    first = max(0, i - long)
    return [first, last]`,englishPseudocode:{javascript:`FUNCTION Locate the first and last launch
    Locate the closest launch by undoing the shortest jump.
    If it falls before the board, return no launches.
    Locate the farthest launch by undoing the longest jump, stopping at the start of the board.
    Return the farthest and closest indices.`,python:`FUNCTION Locate the first and last launch
    Locate the closest launch by undoing the shortest jump.
    If it falls before the board, return no launches.
    Locate the farthest launch by undoing the longest jump, stopping at the start of the board.
    Return the farthest and closest indices.`},walkthrough:`Landing 3 allows jumps of 2 through 5.
Reversing a two-place jump reaches 1. Reversing five would reach −2, before the board, so use 0.
Both indices 0 and 1 can launch. Return [0, 1].`,pythonWalkthrough:`Landing 3 allows jumps of 2 through 5.
Reversing a two-place jump reaches 1. Reversing five would reach −2, before the board, so use 0.
Both indices 0 and 1 can launch. Return [0, 1].`,explanation:"Every index between the returned endpoints is the right distance away. A later step checks which of those positions are actually reachable.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`i = 3
short = 2
long = 5
Output = [0, 1]`}],e=[{args:[3,2,5],want:[0,1]},{args:[1,2,5],want:[]},{args:[8,2,5],want:[3,6]}],s={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,s as default,t as descriptionMarkdown,n as solutions};
