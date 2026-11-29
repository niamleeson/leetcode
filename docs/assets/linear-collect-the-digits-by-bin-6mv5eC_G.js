const t="Given a list of digits from 0 to 9, return ten counts in digit order.\n\n**Examples**\n\n```text\ndigits = [2, 0, 2]\nOutput = [1, 0, 2, 0, 0, 0, 0, 0, 0, 0]\n```\n\n```text\ndigits = []\nOutput = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]\n```",n=[{title:"Collect the digits by bin",intuition:"A digit itself tells you which count to increase.",approach:"Create one empty bin for each digit, then tally every input digit in its bin.",hints:["Where should a second copy of 7 go?"],code:`function solve(digits) {
    const counts = Array(10).fill(0);
    for (const digit of digits) counts[digit]++;
    return counts;
}`,pythonCode:`def solve(digits):
    counts = [0] * 10
    for digit in digits:
        counts[digit] += 1
    return counts`,englishPseudocode:{javascript:`FUNCTION collect the digits by bin
    Give each digit from zero through nine an empty bin
    For each input digit:
        Add one to its own bin
    Return the bin counts in order`,python:`FUNCTION collect the digits by bin
    Give each digit from zero through nine an empty bin
    For each input digit:
        Add one to its own bin
    Return the bin counts in order`},walkthrough:`1. For [2, 0, 2], increase bin 2 to 1, bin 0 to 1, and bin 2 to 2.
2. Return [1, 0, 2, 0, 0, 0, 0, 0, 0, 0].`,pythonWalkthrough:`1. For [2, 0, 2], increase bin 2 to 1, bin 0 to 1, and bin 2 to 2.
2. Return [1, 0, 2, 0, 0, 0, 0, 0, 0, 0].`,explanation:"Different digit values have distinct bins. Duplicate digits increase the same bin.",timeComplexity:"O(N + 10)",spaceComplexity:"O(1)",variables:{N:"number of digits; the ten bins have fixed size"},example:`digits = [2, 0, 2]
Output = [1, 0, 2, 0, 0, 0, 0, 0, 0, 0]`}],i=[{args:[[2,0,2]],want:[1,0,2,0,0,0,0,0,0,0]},{args:[[]],want:[0,0,0,0,0,0,0,0,0,0]},{args:[[9]],want:[0,0,0,0,0,0,0,0,0,1]}],e={descriptionMarkdown:t,solutions:n,cases:i};export{i as cases,e as default,t as descriptionMarkdown,n as solutions};
