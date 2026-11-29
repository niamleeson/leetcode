const n="Write a function that prints 0 exactly once. Calling it should produce one line of output.\n\n**Examples**\n\n```text\nPrinted lines = [0]\n```",t=[{title:"Print zero and finish",intuition:"A function can finish immediately after its first action. This is what a stopping case will look like.",approach:"Print the requested number and let the function finish.",hints:["What is the entire output at the stopping case?"],code:`function solve() {
    console.log(0);
}`,pythonCode:`def solve():
    print(0)`,englishPseudocode:{javascript:`FUNCTION print zero and finish
    Print zero once
    Finish the call`,python:`FUNCTION print zero and finish
    Print zero once
    Finish the call`},walkthrough:`Enter the function.
Print 0 on its own line.
Reach the end. The printed output is [0].`,pythonWalkthrough:`Enter the function.
Print 0 on its own line.
Reach the end. The printed output is [0].`,explanation:"The visible result is a single printed line. Reaching the end produces no second line.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:"Printed lines = [0]"}],e=[{args:[],want:[0]}],i="prints",o={descriptionMarkdown:n,solutions:t,cases:e,output:i};export{e as cases,o as default,n as descriptionMarkdown,i as output,t as solutions};
