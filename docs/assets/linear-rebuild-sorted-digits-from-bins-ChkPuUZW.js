const t="Given ten nonnegative counts for digits 0 through 9, return the sorted list that these counts describe.\n\n**Examples**\n\n```text\ncounts = [1, 0, 2, 0, 0, 0, 0, 0, 0, 0]\nOutput = [0, 2, 2]\n```\n\n```text\ncounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]\nOutput = []\n```",n=[{title:"Rebuild sorted digits from bins",intuition:"The bin number gives the value and the bin count gives its multiplicity.",approach:"Visit bins in numerical order, writing each digit as many times as requested.",hints:["What should an empty bin add to the answer?"],code:`function solve(counts) {
    const result = [];
    for (let digit = 0; digit < counts.length; digit++) {
        for (let copy = 0; copy < counts[digit]; copy++) result.push(digit);
    }
    return result;
}`,pythonCode:`def solve(counts):
    result = []
    for digit, count in enumerate(counts):
        for _ in range(count):
            result.append(digit)
    return result`,englishPseudocode:{javascript:`FUNCTION rebuild sorted digits from bins
    Start with an empty sorted result
    Visit the digits in increasing order:
        Write the current digit once for each copy in its bin
    Return the result`,python:`FUNCTION rebuild sorted digits from bins
    Start with an empty sorted result
    Visit the digits in increasing order:
        Write the current digit once for each copy in its bin
    Return the result`},walkthrough:`1. For [1, 0, 2, 0, 0, 0, 0, 0, 0, 0], bin 0 contributes one zero, bin 1 contributes nothing, and bin 2 contributes two twos.
2. All later bins are empty.
3. Return [0, 2, 2].`,pythonWalkthrough:`1. For [1, 0, 2, 0, 0, 0, 0, 0, 0, 0], bin 0 contributes one zero, bin 1 contributes nothing, and bin 2 contributes two twos.
2. All later bins are empty.
3. Return [0, 2, 2].`,explanation:"Reading smaller bins before larger bins guarantees the returned order.",timeComplexity:"O(R + 10)",spaceComplexity:"O(R)",variables:{R:"number of digits written to the output"},example:`counts = [1, 0, 2, 0, 0, 0, 0, 0, 0, 0]
Output = [0, 2, 2]`}],e=[{args:[[1,0,2,0,0,0,0,0,0,0]],want:[0,2,2]},{args:[[0,0,0,0,0,0,0,0,0,0]],want:[]},{args:[[0,0,0,0,0,0,0,0,0,2]],want:[9,9]}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
