const e='A badge label consists only of a and b. You may change at most one b to a. Return the alphabetically smallest label you can make.\n\n**Examples**\n\n```text\nlabel = "abba"\nOutput = "aaba"\n```\n\n```text\nlabel = "aaa"\nOutput = "aaa"\n```',t=[{title:"Spend one edit on the earliest improvable letter",intuition:"Improving an earlier position wins before any choice at a later position can affect the comparison.",approach:"Find the first occurrence of the worse letter. If there is no such letter, return the original label. Change just that occurrence to the better letter and return the result.",hints:["Which occurrence of b should receive the edit?"],code:`function solve(label) {
    const i = label.indexOf("b");
    if (i < 0) return label;
    return label.slice(0, i) + "a" + label.slice(i + 1);
}`,pythonCode:`def solve(label):
    i = label.find("b")
    if i < 0:
        return label
    return label[:i] + "a" + label[i + 1:]`,englishPseudocode:{javascript:`FUNCTION Spend one edit on the earliest improvable letter with label
    Find the first occurrence of the worse letter.
    If there is no such letter, return the original label.
    Change just that occurrence to the better letter and return the result.`,python:`FUNCTION Spend one edit on the earliest improvable letter with label
    Find the first occurrence of the worse letter.
    If there is no such letter, return the original label.
    Change just that occurrence to the better letter and return the result.`},walkthrough:`1. The first letter of "abba" is already a.
2. The b at position 1 is the earliest improvement.
3. Replace it by a. Return "aaba".`,pythonWalkthrough:`1. The first letter of "abba" is already a.
2. The b at position 1 is the earliest improvement.
3. Replace it by a. Return "aaba".`,explanation:"Changing a later b leaves this first b unchanged and therefore produces a larger result.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"length of the label"},example:`label = "abba"
Output = "aaba"`}],a=[{args:["abba"],want:"aaba"},{args:["aaa"],want:"aaa"},{args:["b"],want:"a"}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
