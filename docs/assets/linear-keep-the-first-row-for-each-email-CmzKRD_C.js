const e='Each row is [ID, email]. Return the first full row for each distinct email, preserving input order. All emails are lowercase ASCII strings.\n\n**Examples**\n\n```text\nrows = [[4, "a"], [7, "b"], [2, "a"]]\nOutput = [[4, "a"], [7, "b"]]\n```\n\n```text\nrows = []\nOutput = []\n```',a=[{title:"Keep the first row for each email",intuition:"Once an email has been accepted, all later rows with that same email are duplicates for this task.",approach:"Record seen emails while scanning the rows. Append an entire row only on its email’s first appearance.",hints:["Why should a different ID with the same email still be skipped?"],code:`function solve(rows) {
    const seen = new Set();
    const kept = [];
    for (const row of rows) {
        const email = row[1];
        if (seen.has(email)) continue;
        seen.add(email);
        kept.push(row);
    }
    return kept;
}`,pythonCode:`def solve(rows):
    seen = set()
    kept = []
    for row in rows:
        email = row[1]
        if email not in seen:
            seen.add(email)
            kept.append(row)
    return kept`,englishPseudocode:{javascript:`FUNCTION keep the first row for each email
    Start with no saved emails and an empty result
    For each row in arrival order:
        Read its email
        If the email is new:
            Remember it and append the complete row
    Return the retained rows`,python:`FUNCTION keep the first row for each email
    Start with no saved emails and an empty result
    For each row in arrival order:
        Read its email
        If the email is new:
            Remember it and append the complete row
    Return the retained rows`},walkthrough:`1. For [[4, 'a'], [7, 'b'], [2, 'a']], keep the first row for a and the first for b.
2. The last row repeats a, so skip it.
3. Return [[4, 'a'], [7, 'b']].`,pythonWalkthrough:`1. For [[4, 'a'], [7, 'b'], [2, 'a']], keep the first row for a and the first for b.
2. The last row repeats a, so skip it.
3. Return [[4, 'a'], [7, 'b']].`,explanation:"The choice of email as the duplicate key matches dropping duplicate DataFrame rows on a subset of the columns while keeping the first.",timeComplexity:"O(R × L) expected",spaceComplexity:"O(R)",variables:{R:"number of rows",L:"maximum email length, at least one, for hashing and comparison"},example:`rows = [[4, "a"], [7, "b"], [2, "a"]]
Output = [[4, "a"], [7, "b"]]`}],n=[{args:[[[4,"a"],[7,"b"],[2,"a"]]],want:[[4,"a"],[7,"b"]]},{args:[[]],want:[]},{args:[[[1,"a"],[1,"a"]]],want:[[1,"a"]]}],t={descriptionMarkdown:e,solutions:a,cases:n};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
