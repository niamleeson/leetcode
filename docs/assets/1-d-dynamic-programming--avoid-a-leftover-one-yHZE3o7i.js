const t="When a split already contains one 3 and has exactly 4 left, compare using 3 and 1 for those remaining units with using 2 and 2. Given the product of the factors selected so far, return the larger final product.\n\n**Examples**\n\n```text\nproduct = 3\nOutput = 12\n```\n\n```text\nproduct = 9\nOutput = 36\n```",e=[{title:"Avoid a leftover one",intuition:"A split into threes needs one adjustment if it would end in a one.",approach:"Try both ways to spend the last four units. Return the product of the better split with the earlier factors.",hints:["The two candidate endings use the same sum of four."],code:`function solve(product) {
    const withOne = product * 3 * 1;
    const withTwos = product * 2 * 2;
    return Math.max(withOne, withTwos);
}`,pythonCode:`def solve(product):
    withOne = product * 3 * 1
    withTwos = product * 2 * 2
    return max(withOne, withTwos)`,englishPseudocode:{javascript:`FUNCTION Avoid a leftover one
    Try both ways to spend the last four units.
    Return the product of the better split with the earlier factors.`,python:`FUNCTION Avoid a leftover one
    Try both ways to spend the last four units.
    Return the product of the better split with the earlier factors.`},walkthrough:`For a total of seven, one 3 has already been chosen.
Finishing with 3 and 1 gives 9. Finishing with 2 and 2 gives 12.`,pythonWalkthrough:`For a total of seven, one 3 has already been chosen.
Finishing with 3 and 1 gives 9. Finishing with 2 and 2 gives 12.`,explanation:"A 1 contributes nothing to multiplication. Keeping a final 4 or using 2 and 2 avoids wasting that unit.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`product = 3
Output = 12`}],n=[{args:[3],want:12},{args:[9],want:36}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
