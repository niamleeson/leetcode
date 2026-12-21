const e='Write solve(a, b). Both patterns contain lowercase letters and digits 1–9. No two digits touch. Each digit hides that many letters. Return whether both patterns can describe the same word.\n\n**Examples**\n\n```text\nsolve("2x", "3")\nOutput = true\n```\n\n```text\nsolve("2x", "abz")\nOutput = false\n```',t={question:"With a gap of −2, which pattern must provide the next letter?",answer:"The second pattern has two unused blanks. Read from the first pattern. A letter there fills one blank and raises the gap to −1."},n=[{title:"Compare two patterns with single digits",code:`function solve(a, b) {
    const digit = c => c >= '1' && c <= '9';
    let i = 0, j = 0, gap = 0;
    while (i < a.length || j < b.length) {
        if (gap <= 0 && digit(a[i])) gap += Number(a[i++]);
        else if (gap >= 0 && digit(b[j])) gap -= Number(b[j++]);
        else if (gap > 0 && j < b.length) {
            j++;
            gap--;
        } else if (gap < 0 && i < a.length) {
            i++;
            gap++;
        } else if (gap === 0 && a[i] === b[j]) {
            i++;
            j++;
        } else return false;
    }
    return gap === 0;
}`,pythonCode:`def solve(a, b):
    i = j = gap = 0
    while i < len(a) or j < len(b):
        if gap <= 0 and i < len(a) and a[i].isdigit():
            gap += int(a[i])
            i += 1
        elif gap >= 0 and j < len(b) and b[j].isdigit():
            gap -= int(b[j])
            j += 1
        elif gap > 0 and j < len(b):
            j += 1
            gap -= 1
        elif gap < 0 and i < len(a):
            i += 1
            gap += 1
        elif gap == 0 and i < len(a) and j < len(b) and a[i] == b[j]:
            i += 1
            j += 1
        else:
            return False
    return gap == 0`,englishPseudocode:{javascript:`FUNCTION compare two patterns
    Start both positions and the gap at zero
    While either pattern has unread characters
        Read an eligible digit on the first side and add its value
        Otherwise read an eligible digit on the second side and subtract its value
        Otherwise use a letter on the shorter side to close one blank
        If level, require matching letters and advance both positions
        If no move works, return false
    Return whether the gap is zero`,python:`FUNCTION compare two patterns
    Start both positions and the gap at zero
    While either pattern has unread characters
        Read an eligible digit on the first side and add its value
        Otherwise read an eligible digit on the second side and subtract its value
        Otherwise use a letter on the shorter side to close one blank
        If level, require matching letters and advance both positions
        If no move works, return false
    Return whether the gap is zero`},walkthrough:"For “2x” and “3”, read the 2 on the first side. gap = 2. Read the 3 on the second side. gap = −1. The x on the first side fills the last blank. Both inputs end at gap = 0. Return true.",pythonWalkthrough:"For “2x” and “3”, (i, j, gap) changes from (0, 0, 0) to (1, 0, 2), then (1, 1, −1). Read x to reach (2, 1, 0). Both patterns end together, so return True.",intuition:"Keep one difference, the number of positions read on the first side minus those read on the second. A positive gap means the first side has unused blanks.",approach:"Read from the side that is behind. A digit can cross zero and reverse which side is ahead. At zero, compare visible letters directly if there is no digit.",hints:["Add lengths on the first side and subtract them on the second.","When the gap is positive, which side must catch up?"],explanation:"We only read a literal against another matching literal or an available blank. Thus all unmatched positions are blanks. Their count and side are enough to continue. Since the digits never touch, every number has exactly one reading.",timeComplexity:"O(n + m)",spaceComplexity:"O(1) extra space",variables:{n:"length of a",m:"length of b"}}],a=[{args:["2x","3"],want:!0},{args:["2x","abz"],want:!1},{args:["a2b","1x1b"],want:!0},{args:["a","1"],want:!0},{args:["2","1"],want:!1},{args:["a1","b1"],want:!1},{args:["abc","a1c"],want:!0},{args:["3x","2"],want:!1},{args:["2","abc"],want:!1}],i={descriptionMarkdown:e,designCheck:t,solutions:n,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as designCheck,n as solutions};
