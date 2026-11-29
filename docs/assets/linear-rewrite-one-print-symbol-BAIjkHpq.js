const e='A print format doubles each lowercase x as xx, drops a period, and keeps any other lowercase ASCII letter. Return the output for one input symbol.\n\n**Examples**\n\n```text\nsymbol = "x"\nOutput = "xx"\n```\n\n```text\nsymbol = "."\nOutput = ""\n```',n=[{title:"Rewrite one print symbol",intuition:"One input symbol can produce zero, one or two output letters.",approach:"Handle the deletion and expansion rules, then keep ordinary letters.",hints:["Which symbol contributes nothing?"],code:`function solve(symbol) {
    if (symbol === '.') return '';
    if (symbol === 'x') return 'xx';
    return symbol;
}`,pythonCode:`def solve(symbol):
    if symbol == '.':
        return ''
    if symbol == 'x':
        return 'xx'
    return symbol`,englishPseudocode:{javascript:`FUNCTION rewrite one print symbol
    For a period, return no output
    For x, return two copies of x
    For every other letter, return the original symbol`,python:`FUNCTION rewrite one print symbol
    For a period, return no output
    For x, return two copies of x
    For every other letter, return the original symbol`},walkthrough:`1. The symbol is x.
2. It is not a period.
3. The expansion rule gives two copies.
4. Return 'xx'.`,pythonWalkthrough:`1. The symbol is x.
2. It is not a period.
3. The expansion rule gives two copies.
4. Return 'xx'.`,explanation:"The replacement depends only on the current symbol, so the same rule can be applied across a full line.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`symbol = "x"
Output = "xx"`}],o=[{args:["x"],want:"xx"},{args:["."],want:""},{args:["a"],want:"a"}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
