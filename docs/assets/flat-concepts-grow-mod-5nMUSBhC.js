const e=`A counter doubles its value once per round, wrapping at a positive modulus. Return its reading after zero or more rounds. Inputs are integers with modulus at most 100 and value a valid starting position.

**Examples**

\`\`\`text
value = 3
rounds = 3
modulus = 5
Output = 4
\`\`\`

\`\`\`text
value = 0
rounds = 5
modulus = 1
Output = 0
\`\`\``,n=[{title:"Keep a running remainder after every doubling",intuition:"Two counts on the same dial position still agree on the next position after you double them.",hints:["Which value do you carry into the second round when the first one wraps?"],approach:"Update the dial once per round using only the previous remainder.",code:`function solve(value, rounds, modulus) {
    for (let i = 0; i < rounds; i++) value = (2 * value) % modulus;
    return value;
}`,pythonCode:`def solve(value, rounds, modulus):
    for _ in range(rounds):
        value = (2 * value) % modulus
    return value`,walkthrough:`Start at 3 on a five-position dial. The first doubling gives 6, so the dial reads 1.
The next doubling gives 2, then the third gives 4. Return 4.`,pythonWalkthrough:`Start at 3 on a five-position dial. The first doubling gives 6, so the dial reads 1.
The next doubling gives 2, then the third gives 4. Return 4.`,explanation:"Each discarded multiple of the modulus would still be a multiple after doubling.",timeComplexity:"O(R + 1)",spaceComplexity:"O(1)",variables:{R:"number of rounds"},englishPseudocode:{javascript:`FUNCTION keep a running remainder after every doubling
    Start with the given dial position
    For every round:
        Double the current reading and remove complete turns
    Return the final position`,python:`FUNCTION keep a running remainder after every doubling
    Start with the given dial position
    For every round:
        Double the current reading and remove complete turns
    Return the final position`},example:`value = 3
rounds = 3
modulus = 5
Output = 4`}],t=[{args:[3,3,5],want:4},{args:[0,5,1],want:0},{args:[2,0,3],want:2}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
