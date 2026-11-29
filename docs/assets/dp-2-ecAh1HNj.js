const n="Start at 1, print it, and call your zero-printing function. Predict the two lines before running it.\n\n**Examples**\n\n```text\nPrinted lines = [1, 0]\n```",t=[{title:"Hand off one smaller number",intuition:"The first call delegates just the last line of output to a separate function.",approach:"Do the first print in the caller and give the last print to a helper.",hints:["Which call owns the final printed line?"],code:`function solve() {
    function printZero() {
        console.log(0);
    }
    console.log(1);
    printZero();
}`,pythonCode:`def solve():
    def print_zero():
        print(0)
    print(1)
    print_zero()`,englishPseudocode:{javascript:`FUNCTION hand off one smaller number
    FUNCTION print the final number
        Print zero
    Print one
    Call the function that prints the final number`,python:`FUNCTION hand off one smaller number
    FUNCTION print the final number
        Print zero
    Print one
    Call the function that prints the final number`},walkthrough:`Print 1.
Call the smaller function. It prints 0 and finishes.
The first call finishes with printed output [1, 0].`,pythonWalkthrough:`Print 1.
Call the smaller function. It prints 0 and finishes.
The first call finishes with printed output [1, 0].`,explanation:"The second line appears because the helper is called after the first print.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:"Printed lines = [1, 0]"}],e=[{args:[],want:[1,0]}],i="prints",r={descriptionMarkdown:n,solutions:t,cases:e,output:i};export{e as cases,r as default,n as descriptionMarkdown,i as output,t as solutions};
