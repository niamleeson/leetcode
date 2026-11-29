const e=`Two switches hold integer bits 0 or 1. Update them simultaneously: the first becomes the OR of the two old bits, and the second becomes their XOR. Return the two new bits in that order. OR is on when either old switch was on. XOR is on when exactly one old switch was on.

**Examples**

\`\`\`text
first = 0
second = 1
Output = [1, 1]
\`\`\`

\`\`\`text
first = 1
second = 1
Output = [1, 0]
\`\`\``,t=[{args:[0,1],want:[1,1]},{args:[1,1],want:[1,0]}],s=[{title:"Update one ordered pair of switches",intuition:"Work out each new bit from the same old pair. One lit switch becomes two, two become one, and zero stay zero.",approach:"Use the old pair to decide whether either switch was lit. Use that same pair to decide whether exactly one was lit. Return these two decisions as bits.",hints:["If the old switches are both lit, which of the two rules still gives one?"],code:`function solve(first, second) {
    const either = first | second;
    const different = first ^ second;
    return [either, different];
}`,pythonCode:`def solve(first, second):
    either = first | second
    different = first ^ second
    return [either, different]`,englishPseudocode:{javascript:`FUNCTION update one ordered pair of switches
    Use the old pair to decide whether either switch was lit
    Use that same pair to decide whether exactly one was lit
    Return these two decisions as bits`,python:`FUNCTION update one ordered pair of switches
    Use the old pair to decide whether either switch was lit
    Use that same pair to decide whether exactly one was lit
    Return these two decisions as bits`},walkthrough:`1. Start with first 0 and second 1. One of the old switches is lit, so OR gives 1.
2. Exactly one old switch is lit, so XOR also gives 1. Return [1,1].`,pythonWalkthrough:`1. Start with first 0 and second 1. One of the old switches is lit, so OR gives 1.
2. Exactly one old switch is lit, so XOR also gives 1. Return [1,1].`,explanation:"The four old pairs 00, 01, 10 and 11 become 00, 11, 11 and 10 respectively. Inspecting all four shows that zero lit switches can never become a nonzero number, and a nonzero pair always leaves a light on.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 0
second = 1
Output = [1, 1]`}],o={descriptionMarkdown:e,cases:t,solutions:s};export{t as cases,o as default,e as descriptionMarkdown,s as solutions};
