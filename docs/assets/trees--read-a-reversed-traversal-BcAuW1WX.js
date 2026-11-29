const e='You are given the node labels in root-right-left traversal order for a tree. Return the child-before-parent order with left subtrees before right subtrees.\n\n**Examples**\n\n```text\nvisits = ["A", "C", "B", "D"]\nOutput = ["D", "B", "C", "A"]\n```\n\n```text\nvisits = ["A"]\nOutput = ["A"]\n```',t=[{title:"Read a reversed traversal",intuition:"Reversing puts descendants before their parent and reverses the order between the right and left subtree groups.",approach:"Read the supplied traversal backward to recover postorder.",hints:["Which subtree must appear earlier in the original list to appear later after reversal?"],code:`function solve(visits) {
    return [...visits].reverse();
}`,pythonCode:`def solve(visits):
    return visits[::-1]`,englishPseudocode:{javascript:`FUNCTION read a reversed traversal
    Begin at the end of the root-right-left visit list
    Read each label backward through the start
    Return the resulting left-right-root order`,python:`FUNCTION read a reversed traversal
    Begin at the end of the root-right-left visit list
    Read each label backward through the start
    Return the resulting left-right-root order`},walkthrough:`1. Tree A has children B and C; B has child D. Root-right-left visits [A,C,B,D].
2. Reading backward visits D before B, places the B subtree before C, and finishes at A.
3. Return [D,B,C,A].`,pythonWalkthrough:`1. Tree A has children B and C; B has child D. Root-right-left visits [A,C,B,D].
2. Reading backward visits D before B, places the B subtree before C, and finishes at A.
3. Return [D,B,C,A].`,explanation:"Reversing ordinary root-left-right preorder would visit the right subtree before the left.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of visited nodes"},example:`visits = ["A", "C", "B", "D"]
Output = ["D", "B", "C", "A"]`}],r=[{args:[["A","C","B","D"]],want:["D","B","C","A"]},{args:[["A"]],want:["A"]}],s={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,s as default,e as descriptionMarkdown,t as solutions};
