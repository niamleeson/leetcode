const e=`Find every start where two decimal digits equal code, a pair of digits. Use the decimal value modulo seven to filter candidates, then compare the actual digits. Leading zeroes count as a digit.

**Examples**

\`\`\`text
digits = [0, 7, 1, 4]
code = [1, 4]
Output = [2]
\`\`\`

\`\`\`text
digits = []
code = [0, 0]
Output = []
\`\`\``,i=[{args:[[0,7,1,4],[1,4]],want:[2]},{args:[[],[0,0]],want:[]}],t=[{title:"Find every matching two-digit code with a rolling remainder",intuition:"Two different windows can have the same remainder. An equal remainder earns an exact comparison.",approach:"If fewer than two digits are present, return no starts. Compute the target and first window remainders. For each valid start. Return verified starts.",hints:["When moving the window, how much does its old tens digit contribute?"],code:`function solve(digits, code) {
    if (digits.length < 2) return [];
    const wanted = (10 * code[0] + code[1]) % 7;
    let value = (10 * digits[0] + digits[1]) % 7;
    const out = [];
    for (let i = 0; i + 1 < digits.length; i++) {
        if (value === wanted && digits[i] === code[0] && digits[i + 1] === code[1]) out.push(i);
        if (i + 2 < digits.length) {
            const shifted = (value - 10 * digits[i]) * 10 + digits[i + 2];
            value = ((shifted % 7) + 7) % 7;
        }
    }
    return out;
}`,pythonCode:`def solve(digits, code):
    if len(digits) < 2:
        return []
    wanted = (10 * code[0] + code[1]) % 7
    value = (10 * digits[0] + digits[1]) % 7
    out = []
    for i in range(len(digits) - 1):
        if value == wanted and digits[i] == code[0] and digits[i + 1] == code[1]:
            out.append(i)
        if i + 2 < len(digits):
            value = ((value - 10 * digits[i]) * 10 + digits[i + 2]) % 7
    return out`,englishPseudocode:{javascript:`FUNCTION find every matching two-digit code with a rolling remainder
    If fewer than two digits are present, return no starts
    Compute the target and first window remainders
    For each valid start:
        If remainders agree, check both digits before recording the start
        If another window fits, remove the old tens digit, shift the remaining digit left and add the incoming digit
        Reduce back to a remainder between zero and six
    Return verified starts`,python:`FUNCTION find every matching two-digit code with a rolling remainder
    If fewer than two digits are present, return no starts
    Compute the target and first window remainders
    For each valid start:
        If remainders agree, check both digits before recording the start
        If another window fits, remove the old tens digit, shift the remaining digit left and add the incoming digit
        Reduce back to a remainder between zero and six
    Return verified starts`},walkthrough:`1. Find [1,4] in [0,7,1,4]. Both 14 and 07 have remainder 0. Reject 07 after checking its digits.
2. For 71 the updated remainder is 1. Skip it.
3. Moving to 14 gives remainder 0; its digits also agree. Return [2].`,pythonWalkthrough:`1. Find [1,4] in [0,7,1,4]. Both 14 and 07 have remainder 0. Reject 07 after checking its digits.
2. For 71 the updated remainder is 1. Skip it.
3. Moving to 14 gives remainder 0; its digits also agree. Return [2].`,explanation:"Decimal shifting preserves equivalence modulo seven. Equal remainders alone cannot distinguish 07 from 14.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of digits; extra working space beyond the result is constant"},example:`digits = [0, 7, 1, 4]
code = [1, 4]
Output = [2]`}],n={descriptionMarkdown:e,cases:i,solutions:t};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
