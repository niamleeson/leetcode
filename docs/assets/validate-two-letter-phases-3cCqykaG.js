const e='Write `solve(s)` for a string containing only a and b. Return true if every a comes before every b. Either kind of letter may be absent.\n\n**Examples**\n\n```text\ns = "aabba"\nOutput = false\n```\n\n```text\ns = "bbbb"\nOutput = true\n```',t={question:"Which event proves the answer is false immediately, and what result should you return after a scan that never sees it?",answer:"Reading a after any earlier b supplies a violating pair. If the scan finishes without such a pair, the order holds even for a single-letter alphabet."},a=[{title:"Check all letters in one scan",intuition:"All valid strings consist of a possibly empty a phase followed by a possibly empty b phase. You only need to remember whether that transition has happened.",approach:"Start with seenB false. Set it when reading b. Return false if an a arrives after the flag is set. Return true on reaching the end.",hints:["Does seeing b as the first character already give a violation?","Compare ab and ba. Do counts distinguish their order?"],explanation:"Any rejected input has a specific earlier b and later a. Conversely, a violation always includes just such a later a, so the scan catches every invalid ordering.",code:`function solve(s) {
    let seenB = false;
    for (const letter of s) {
        if (letter === "b") seenB = true;
        else if (seenB) return false;
    }
    return true;
}`,pythonCode:`def solve(s):
    seen_b = False
    for letter in s:
        if letter == "b":
            seen_b = True
        elif seen_b:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION check all letters in one scan
    Begin in the a phase
    Read the letters in order
        A b switches to the b phase
        An a in the b phase immediately returns false
    Return true after a complete scan`,python:`FUNCTION check all letters in one scan
    Begin in the a phase
    Read the letters in order
        A b switches to the b phase
        An a in the b phase immediately returns false
    Return true after a complete scan`},walkthrough:`1. In aabba, the first two a's leave the flag false. The b at index 2 sets it. The b at index 3 keeps it set.
2. The final a has a b to its left, so return false.`,pythonWalkthrough:`1. In aabba, the first two a's leave the flag false. The b at index 2 sets it. The b at index 3 keeps it set.
2. The final a has a b to its left, so return false.`,timeComplexity:"O(n)",spaceComplexity:"O(1)",variables:{n:"number of letters"},example:`s = "aabba"
Output = false`}],n=[{args:["aabba"],want:!1},{args:["bbbb"],want:!0},{args:["aa"],want:!0},{args:["abb"],want:!0},{args:["ba"],want:!1},{args:["a"],want:!0}],s={descriptionMarkdown:e,designCheck:t,solutions:a,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as designCheck,a as solutions};
