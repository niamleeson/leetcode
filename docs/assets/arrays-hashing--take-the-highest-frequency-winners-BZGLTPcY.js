const e=`buckets[f] contains keys occurring f times, already in the order to use for ties. Collect the first k keys from the highest frequencies down. Assume k is positive and there are at least k keys.

**Examples**

\`\`\`text
buckets = [[], [8], [4, 7], [], [9]]
k = 2
Output = [9, 4]
\`\`\`

\`\`\`text
buckets = [[], [5, 6]]
k = 1
Output = [5]
\`\`\``,n=[{title:"Take the highest-frequency winners",intuition:"The frequency is already encoded by the bucket’s position, so visiting buckets backward ranks all their contents.",approach:"Visit decreasing frequencies and stop immediately after collecting the kth key.",hints:["A tie need not be read past the requested number of winners."],code:`function solve(buckets, k) {
    let winners = [];
    for (let f = buckets.length - 1; f > 0; f--) {
        for (const key of buckets[f]) {
            winners.push(key);
            if (winners.length === k) {
                return winners;
            }
        }
    }
}`,pythonCode:`def solve(buckets, k):
    winners = []
    for f in range(len(buckets)-1,0,-1):
        for key in buckets[f]:
            winners.append(key)
            if len(winners) == k:
                return winners`,englishPseudocode:{javascript:`FUNCTION collect high-frequency keys
    Read bucket sizes from highest frequency to lowest
    For each key in a visited bucket:
        Add it to the result
        Return immediately when the requested number have been collected`,python:`FUNCTION collect high-frequency keys
    Read bucket sizes from highest frequency to lowest
    For each key in a visited bucket:
        Add it to the result
        Return immediately when the requested number have been collected`},walkthrough:`1. For [[],[8],[4,7],[],[9]], start at frequency 4 and take 9.
2. Frequency 3 is empty. At frequency 2 take 4.
3. Two keys are enough; return [9,4].`,pythonWalkthrough:`1. For [[],[8],[4,7],[],[9]], start at frequency 4 and take 9.
2. Frequency 3 is empty. At frequency 2 take 4.
3. Two keys are enough; return [9,4].`,explanation:"The frequency-counting pass and the bucket-building pass can both finish before this final selection pass begins.",timeComplexity:"O(B + K)",spaceComplexity:"O(K)",variables:{B:"Number of frequency buckets.",K:"Number of selected keys."},example:`buckets = [[], [8], [4, 7], [], [9]]
k = 2
Output = [9, 4]`}],t=[{args:[[[],[8],[4,7],[],[9]],2],want:[9,4]},{args:[[[],[5,6]],1],want:[5]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
