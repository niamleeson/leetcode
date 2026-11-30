const n="Return the indices of every interior value strictly larger than both neighboring values.\n\n**Examples**\n\n```text\nmountain = [1, 4, 3, 8, 5]\nOutput = [1, 3]\n```\n\n```text\nmountain = [2, 4, 4]\nOutput = []\n```",e=[{title:"Test each position with two neighbors",intuition:"The preceding exercises tell you which positions are legal and how to test one. Keep the index each time the test passes.",hints:["Which positions can be skipped without reading their values?"],approach:"Visit the interior positions. Compare both neighbors and append the index of each strict peak.",code:`var findPeaks = function(mountain) {
    const peaks = [];
    for (let i = 1; i < mountain.length - 1; i++) {
        if (mountain[i] > mountain[i - 1] && mountain[i] > mountain[i + 1]) {
            peaks.push(i);
        }
    }
    return peaks;
};`,pythonCode:`class Solution:
    def findPeaks(self, mountain):
        peaks = []
        for i in range(1, len(mountain) - 1):
            if mountain[i] > mountain[i - 1] and mountain[i] > mountain[i + 1]:
                peaks.append(i)
        return peaks`,englishPseudocode:{javascript:`FUNCTION find all peaks
    Start an empty list of positions
    Visit each position that has a neighbor on both sides
        If its value strictly exceeds both neighbors:
            Record this position
    Return the recorded peaks`,python:`FUNCTION find all peaks
    Start an empty list of positions
    Visit each position that has a neighbor on both sides
        If its value strictly exceeds both neighbors:
            Record this position
    Return the recorded peaks`},walkthrough:`For [1, 4, 3, 8, 5], positions 0 and 4 are endpoints.
Position 1: 4 exceeds 1 and 3, so record 1.
Position 2: 3 does not exceed 4, so skip it.
Position 3: 8 exceeds 3 and 5, so record 3. Return [1, 3].`,pythonWalkthrough:`For [1, 4, 3, 8, 5], positions 0 and 4 are endpoints.
Position 1: 4 exceeds 1 and 3, so record 1.
Position 2: 3 does not exceed 4, so skip it.
Position 3: 8 exceeds 3 and 5, so record 3. Return [1, 3].`,explanation:"Every possible peak is interior. The loop tests each legal position exactly once and stores positions rather than heights.",timeComplexity:"O(N)",spaceComplexity:"O(K + 1)",variables:{N:"number of input heights",K:"number of peaks in the returned list"},example:`mountain = [1, 4, 3, 8, 5]
Output = [1, 3]`}],t=[{args:[[1,4,3,8,5]],want:[1,3]},{args:[[2,4,4]],want:[]},{args:[[3,2,1]],want:[]}],i="findPeaks",o={descriptionMarkdown:n,solutions:e,cases:t,entryPoint:i};export{t as cases,o as default,n as descriptionMarkdown,i as entryPoint,e as solutions};
