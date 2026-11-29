const e=`jumps[row][node] gives the ancestor exactly two to the power row edges above node, or −1 when absent. Return the ancestor k edges above the starting node. The table has enough rows to represent k, and k is nonnegative.

**Examples**

\`\`\`text
jumps = [[-1, 0, 1, 2], [-1, -1, 0, 1], [-1, -1, -1, -1], [-1, -1, -1, -1]]
node = 3
k = 3
Output = 0
\`\`\`

\`\`\`text
jumps = [[-1], [-1], [-1], [-1]]
node = 0
k = 1
Output = -1
\`\`\``,n=[{title:"Climb by combining saved ancestor jumps",intuition:"Any nonnegative distance splits into a sum of distinct powers of two.",approach:"Consume the binary digits of the requested distance in order.",hints:["How could you climb three edges using jumps of length one and two?"],code:`function solve(jumps, node, k) {
    let row = 0;
    while (k > 0 && node !== -1) {
        if (k % 2 === 1) node = jumps[row][node];
        k = Math.floor(k / 2);
        row++;
    }
    return node;
}`,pythonCode:`def solve(jumps, node, k):
    row = 0
    while k > 0 and node != -1:
        if k % 2 == 1:
            node = jumps[row][node]
        k //= 2
        row += 1
    return node`,englishPseudocode:{javascript:`FUNCTION climb by combining saved ancestor jumps
    Consider the jump lengths from smallest to largest
    While distance remains and the ancestor exists:
        Take this saved jump if the next binary digit is one
        Move on to the next digit and longer jump
    Return the node reached, or the missing marker`,python:`FUNCTION climb by combining saved ancestor jumps
    Consider the jump lengths from smallest to largest
    While distance remains and the ancestor exists:
        Take this saved jump if the next binary digit is one
        Move on to the next digit and longer jump
    Return the node reached, or the missing marker`},walkthrough:"From node 3 in the chain 3→2→1→0, climb three edges. Use a one-edge jump to 2 and a two-edge jump from 2 to 0. Return 0.",pythonWalkthrough:"From node 3 in the chain 3→2→1→0, climb three edges. Use a one-edge jump to 2 and a two-edge jump from 2 to 0. Return 0.",explanation:"Combining the rows for the set digits climbs exactly the requested distance along the unique parent chain.",timeComplexity:"O(log(K + 2))",spaceComplexity:"O(1)",variables:{K:"requested number of parent edges"},example:`jumps = [[-1, 0, 1, 2], [-1, -1, 0, 1], [-1, -1, -1, -1], [-1, -1, -1, -1]]
node = 3
k = 3
Output = 0`}],t=[{args:[[[-1,0,1,2],[-1,-1,0,1],[-1,-1,-1,-1],[-1,-1,-1,-1]],3,3],want:0},{args:[[[-1],[-1],[-1],[-1]],0,1],want:-1}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
