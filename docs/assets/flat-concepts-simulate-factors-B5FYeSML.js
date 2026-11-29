const t="Lamp n begins off. Each whole-number divisor of n toggles it once. Return whether it ends on. Use n between 1 and 100.\n\n**Examples**\n\n```text\nn = 9\nOutput = true\n```\n\n```text\nn = 6\nOutput = false\n```",n=[{title:"Toggle a light once for each divisor",intuition:"Two toggles cancel. A factor with a different partner accounts for two toggles, while a repeated square-root factor accounts for one.",hints:["How many visits does the divisor 3 make to lamp 9?"],approach:"Simulate every divisor once, then compare the result with the paired-factor rule.",code:`function solve(n) {
    let on = false;
    for (let d = 1; d <= n; d++) {
        if (n % d === 0) on = !on;
    }
    return on;
}`,pythonCode:`def solve(n):
    on = False
    for d in range(1, n + 1):
        if n % d == 0:
            on = not on
    return on`,walkthrough:`For lamp 9 the divisors are 1, 3 and 9. Switch on at 1, off at 3, and on at 9.
The pair (1, 9) accounts for two flips; 3 has no distinct partner. Return true.`,pythonWalkthrough:`For lamp 9 the divisors are 1, 3 and 9. Switch on at 1, off at 3, and on at 9.
The pair (1, 9) accounts for two flips; 3 has no distinct partner. Return true.`,explanation:"The simulation isolates why only perfect squares have odd divisor counts before using that fact to count all lit lamps.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"lamp number and number of candidate divisors tested"},englishPseudocode:{javascript:`FUNCTION toggle a light once for each divisor
    Start with the light off
    Test each possible divisor from one to the lamp number
        Flip the light only when that divisor fits exactly
    Return the final light state`,python:`FUNCTION toggle a light once for each divisor
    Start with the light off
    Test each possible divisor from one to the lamp number
        Flip the light only when that divisor fits exactly
    Return the final light state`},example:`n = 9
Output = true`}],e=[{args:[9],want:!0},{args:[6],want:!1},{args:[1],want:!0}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
