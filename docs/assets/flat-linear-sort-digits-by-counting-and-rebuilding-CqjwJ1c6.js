const t="Sort a row of decimal digits from zero through nine by counting occurrences, without calling a sorting routine.\n\n**Examples**\n\n```text\ndigits = [5, 0, 5]\nOutput = [0, 5, 5]\n```\n\n```text\ndigits = []\nOutput = []\n```",i=[{args:[[5,0,5]],want:[0,5,5]},{args:[[]],want:[]}],n=[{title:"Sort digits by counting and rebuilding",intuition:"There are only ten possible values. Visiting their bins in numerical order puts every copy in its sorted place.",approach:"Start one empty bin for each digit. For each input digit, add one to its bin. Visit the bins from the smallest digit onward. Return the sorted digits.",hints:["What does an empty bin contribute to the result?"],code:`function solve(digits) {
    const counts = Array(10).fill(0);
    for (const digit of digits) counts[digit]++;
    const out = [];
    for (let digit = 0; digit < 10; digit++) {
        for (let copy = 0; copy < counts[digit]; copy++) out.push(digit);
    }
    return out;
}`,pythonCode:`def solve(digits):
    counts = [0] * 10
    for digit in digits:
        counts[digit] += 1
    out = []
    for digit in range(10):
        for copy in range(counts[digit]):
            out.append(digit)
    return out`,englishPseudocode:{javascript:`FUNCTION sort digits by counting and rebuilding
    Start one empty bin for each digit
    For each input digit, add one to its bin
    Visit the bins from the smallest digit onward:
        Write as many copies as the bin records
    Return the sorted digits`,python:`FUNCTION sort digits by counting and rebuilding
    Start one empty bin for each digit
    For each input digit, add one to its bin
    Visit the bins from the smallest digit onward:
        Write as many copies as the bin records
    Return the sorted digits`},walkthrough:`1. For [5,0,5], bins 0 and 5 hold counts 1 and 2. All others are empty.
2. Visit bin 0 and append 0. Skip bins 1–4. Append 5 twice at bin 5.
3. Bins 6–9 are empty. Return [0,5,5].`,pythonWalkthrough:`1. For [5,0,5], bins 0 and 5 hold counts 1 and 2. All others are empty.
2. Visit bin 0 and append 0. Skip bins 1–4. Append 5 twice at bin 5.
3. Bins 6–9 are empty. Return [0,5,5].`,explanation:"Counting preserves multiplicity and bin order determines the sorted output, including repeated zeroes.",timeComplexity:"O(N + 10)",spaceComplexity:"O(N + 10)",variables:{N:"number of digits, including the output"},example:`digits = [5, 0, 5]
Output = [0, 5, 5]`}],e={descriptionMarkdown:t,cases:i,solutions:n};export{i as cases,e as default,t as descriptionMarkdown,n as solutions};
