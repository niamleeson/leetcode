const e=`Given a partial result out and a pair [first, second], append first, then second, to the end of out. Return out. It is fine to modify out.

**Examples**

\`\`\`text
out = [2, 3]
pair = [5, 4]
Output = [2, 3, 5, 4]
\`\`\`

\`\`\`text
out = []
pair = [8, 9]
Output = [8, 9]
\`\`\``,t=[{title:"Append one pair in order",intuition:"You have already collected the earlier pairs. The next pair belongs after them in the same first-then-second order.",hints:["Should the new pair become one nested entry or two individual entries?"],approach:"Append the two values as separate entries to the end of the existing result.",code:`function solve(out, pair) {
    out.push(pair[0]);
    out.push(pair[1]);
    return out;
}`,pythonCode:`def solve(out, pair):
    out.append(pair[0])
    out.append(pair[1])
    return out`,englishPseudocode:{javascript:`FUNCTION append a pair in order
    Append the first value to the current result
    Append the second value after it
    Return the extended result`,python:`FUNCTION append a pair in order
    Append the first value to the current result
    Append the second value after it
    Return the extended result`},walkthrough:"Start with [2, 3]. Appending the first value 5 yields [2, 3, 5]. Appending the second value 4 yields [2, 3, 5, 4]. Return it.",pythonWalkthrough:"Start with [2, 3]. Appending the first value 5 yields [2, 3, 5]. Appending the second value 4 yields [2, 3, 5, 4]. Return it.",explanation:"The earlier entries stay in their original positions. Two appends use constant amortized time and add two entries.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`out = [2, 3]
pair = [5, 4]
Output = [2, 3, 5, 4]`}],n=[{args:[[2,3],[5,4]],want:[2,3,5,4]},{args:[[],[8,9]],want:[8,9]},{args:[[1],[0,0]],want:[1,0,0]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
