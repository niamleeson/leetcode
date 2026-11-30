const e=`A nonfinal justified line needs spaces blanks spread across gaps gaps. There is at least one gap. Return their widths from left to right, assigning leftover blanks to the leftmost gaps.

**Examples**

~~~text
spaces = 8
gaps = 3
Output = [3, 3, 2]
~~~

~~~text
spaces = 4
gaps = 2
Output = [2, 2]
~~~`,t=[{args:[8,3],want:[3,3,2]},{args:[4,2],want:[2,2]},{args:[5,1],want:[5]}],s=[{title:"Distribute blanks across one line",intuition:"Every gap receives the same base share. At most one extra blank goes to each of the first few gaps.",approach:`Divide the blanks evenly among the gaps
Give one extra blank to the leftmost gaps until the remainder is spent
Return the gap widths in order`,hints:["How many gaps get an extra blank after equal division?"],code:`function solve(spaces, gaps) {
    const base = Math.floor(spaces / gaps);
    const extra = spaces % gaps;
    return Array.from({ length: gaps }, (_, i) => base + (i < extra ? 1 : 0));
}`,pythonCode:`def solve(spaces, gaps):
    base, extra = divmod(spaces, gaps)
    return [base + int(i < extra) for i in range(gaps)]`,englishPseudocode:{javascript:`FUNCTION distribute blanks across one line
    Divide the blanks evenly among the gaps
    Give one extra blank to the leftmost gaps until the remainder is spent
    Return the gap widths in order`,python:`FUNCTION distribute blanks across one line
    Divide the blanks evenly among the gaps
    Give one extra blank to the leftmost gaps until the remainder is spent
    Return the gap widths in order`},walkthrough:"Eight blanks divided among three gaps gives two each and two left over. Give one to the first gap, then one to the second. The widths are [3,3,2].",pythonWalkthrough:"Eight blanks divided among three gaps gives two each and two left over. Give one to the first gap, then one to the second. The widths are [3,3,2].",explanation:"Every gap receives the same base share. At most one extra blank goes to each of the first few gaps. Eight blanks divided among three gaps gives two each and two left over. Give one to the first gap, then one to the second. The widths are [3,3,2].",example:`spaces = 8
gaps = 3
Output = [3, 3, 2]`,timeComplexity:"O(G)",spaceComplexity:"O(G) including output",variables:{G:"number of gaps"}}],a={descriptionMarkdown:e,cases:t,solutions:s};export{t as cases,a as default,e as descriptionMarkdown,s as solutions};
