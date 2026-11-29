const t='Inspection logs contain the stamps A and B. Whenever the incoming stamp matches the most recent surviving stamp, cancel that pair. Otherwise retain the new stamp. Return the surviving stamps as a string.\n\n**Examples**\n\n```text\nstamps = "ABBA"\nOutput = ""\n```\n\n```text\nstamps = "ABAA"\nOutput = "AB"\n```\n\n```text\nstamps = "B"\nOutput = "B"\n```',e=[{title:"Pair inspection stamps",intuition:"Cancellation can expose a new neighbor, so the relevant previous stamp is the latest survivor rather than the previous input character.",approach:"Compare the incoming stamp with the current top and choose either cancellation or push.",hints:["Which stamp remains accessible after a cancellation?"],code:`function solve(stamps) {
    let kept = [];
    for (const stamp of stamps) {
        if (kept.length > 0 && kept.at(-1) === stamp) {
            kept.pop();
        } else {
            kept.push(stamp);
        }
    }
    return kept.join("");
}`,pythonCode:`def solve(stamps):
    kept = []
    for stamp in stamps:
        if len(kept) > 0 and kept[-1] == stamp:
            kept.pop()
        else:
            kept.append(stamp)
    return "".join(kept)`,englishPseudocode:{javascript:`FUNCTION resolve inspection stamps
    Read each incoming stamp in order
    If it matches the newest survivor, remove that survivor and consume this stamp
    Otherwise keep the new stamp
    Return the survivors in their original order`,python:`FUNCTION resolve inspection stamps
    Read each incoming stamp in order
    If it matches the newest survivor, remove that survivor and consume this stamp
    Otherwise keep the new stamp
    Return the survivors in their original order`},walkthrough:`1. For ABBA, keep A, then B.
2. The next B cancels its neighbor, exposing A.
3. The final A cancels it. Return the empty string.`,pythonWalkthrough:`1. For ABBA, keep A, then B.
2. The next B cancels its neighbor, exposing A.
3. The final A cancels it. Return the empty string.`,explanation:"Bracket matching uses complementary pairs. Here equal stamps cancel, but the most recent surviving entry is still the only possible partner.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of stamps."},example:`stamps = "ABBA"
Output = ""`}],n=[{args:["ABBA"],want:""},{args:["ABAA"],want:"AB"},{args:["B"],want:"B"}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
