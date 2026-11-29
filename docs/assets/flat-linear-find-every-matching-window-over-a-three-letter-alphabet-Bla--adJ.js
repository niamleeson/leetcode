const t=`Text and the nonempty pattern use only a, b and c. Return every starting index whose window of pattern length contains equal counts of each letter. Maintain how many of the three counts match after each update.

**Examples**

\`\`\`text
text = "abca"
pattern = "ca"
Output = [2]
\`\`\`

\`\`\`text
text = "aaa"
pattern = "aa"
Output = [0, 1]
\`\`\``,e=[{args:["abca","ca"],want:[2]},{args:["aaa","aa"],want:[0,1]}],n=[{title:"Find every matching window over a three-letter alphabet",intuition:"Removing or adding one letter only changes the equality status of that one counter. Maintaining the total equalities avoids comparing every counter at each start.",approach:"If the pattern does not fit, return no starts. Tally pattern letters and the first window, then count equal slots. Record the first start if all three slots match. For each new window. Return all recorded starts.",hints:["How do you update the match score if a counter crosses its target?"],code:`function solve(text, pattern) {
    const width = pattern.length;
    if (width > text.length) return [];
    const need = [0, 0, 0];
    const have = [0, 0, 0];
    const slotOf = letter => letter.charCodeAt(0) - "a".charCodeAt(0);
    for (let i = 0; i < width; i++) {
        need[slotOf(pattern[i])]++;
        have[slotOf(text[i])]++;
    }
    let matches = 0;
    for (let i = 0; i < 3; i++) if (have[i] === need[i]) matches++;
    const out = matches === 3 ? [0] : [];
    for (let end = width; end < text.length; end++) {
        for (const [letter, delta] of [[text[end - width], -1], [text[end], 1]]) {
            const slot = slotOf(letter);
            if (have[slot] === need[slot]) matches--;
            have[slot] += delta;
            if (have[slot] === need[slot]) matches++;
        }
        if (matches === 3) out.push(end - width + 1);
    }
    return out;
}`,pythonCode:`def solve(text, pattern):
    width = len(pattern)
    if width > len(text):
        return []
    need = [0, 0, 0]
    have = [0, 0, 0]
    for i in range(width):
        need[ord(pattern[i]) - ord("a")] += 1
        have[ord(text[i]) - ord("a")] += 1
    matches = sum(have[i] == need[i] for i in range(3))
    out = [0] if matches == 3 else []
    for end in range(width, len(text)):
        for letter, delta in [(text[end - width], -1), (text[end], 1)]:
            slot = ord(letter) - ord("a")
            if have[slot] == need[slot]:
                matches -= 1
            have[slot] += delta
            if have[slot] == need[slot]:
                matches += 1
        if matches == 3:
            out.append(end - width + 1)
    return out`,englishPseudocode:{javascript:`FUNCTION find every matching window over a three-letter alphabet
    If the pattern does not fit, return no starts
    Tally pattern letters and the first window, then count equal slots
    Record the first start if all three slots match
    For each new window:
        Remove the outgoing letter and add the incoming one, withdrawing each slot’s old match credit before its count changes and restoring credit if it now matches
        Record the start if all slots match
    Return all recorded starts`,python:`FUNCTION find every matching window over a three-letter alphabet
    If the pattern does not fit, return no starts
    Tally pattern letters and the first window, then count equal slots
    Record the first start if all three slots match
    For each new window:
        Remove the outgoing letter and add the incoming one, withdrawing each slot’s old match credit before its count changes and restoring credit if it now matches
        Record the start if all slots match
    Return all recorded starts`},walkthrough:`1. For abca, seek ca. Target counts are [1,0,1]. The first window ab has [1,1,0], with one equal slot.
2. Slide to bc: removing a loses the a match and adding c gains the c match. Only c agrees.
3. Slide to ca: removing b gains the b match and adding a gains the a match. All three agree.
4. Return [2].`,pythonWalkthrough:`1. For abca, seek ca. Target counts are [1,0,1]. The first window ab has [1,1,0], with one equal slot.
2. Slide to bc: removing a loses the a match and adding c gains the c match. Only c agrees.
3. Slide to ca: removing b gains the b match and adding a gains the a match. All three agree.
4. Return [2].`,explanation:"Re-evaluating a slot before and after its change handles both losing and gaining equality. When the outgoing and incoming letters agree, the two adjustments cancel.",timeComplexity:"O(N + M)",spaceComplexity:"O(N)",variables:{N:"length of text including possible matching starts",M:"length of the pattern; counters use constant space"},example:`text = "abca"
pattern = "ca"
Output = [2]`}],a={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
