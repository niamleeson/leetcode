const a=2086,t="2026-12-07",e={kind:"same-approach",summary:"Both solutions scan from left to right and prefer a bucket on the right so two hamsters can share it.",details:["The catalog solution advances past the bucket and its far neighbor after placing a bucket on the right. Any hamster at that far neighbor is already fed.","The daily solutions visit every spot and remember the latest bucket position. When the next hamster reaches a shared bucket, you can see exactly why the count stays the same. Both versions use linear time and constant extra space."]},s=[{title:"Greedy placement with a shared bucket",code:`var minimumBuckets = function(hamsters) {
    let buckets = 0;
    let lastBucket = null;

    for (let i = 0; i < hamsters.length; i++) {
        if (hamsters[i] === '.') continue;
        if (lastBucket === i - 1) continue;

        if (i + 1 < hamsters.length && hamsters[i + 1] === '.') {
            // A bucket here can also feed the hamster two spots ahead.
            lastBucket = i + 1;
        } else if (i > 0 && hamsters[i - 1] === '.') {
            lastBucket = i - 1;
        } else {
            return -1;
        }

        buckets++;
    }

    return buckets;
};`,pythonCode:`class Solution:
    def minimumBuckets(self, hamsters: str) -> int:
        buckets = 0
        last_bucket = None

        for i, spot in enumerate(hamsters):
            if spot == '.':
                continue
            if last_bucket == i - 1:
                continue

            if i + 1 < len(hamsters) and hamsters[i + 1] == '.':
                # A bucket here can also feed the hamster two spots ahead.
                last_bucket = i + 1
            elif i > 0 and hamsters[i - 1] == '.':
                last_bucket = i - 1
            else:
                return -1

            buckets += 1

        return buckets`,intuition:"Look at the middle dot in H.H. A single bucket there feeds both hamsters. Scanning from left to right gives you a simple choice at each hungry hamster. A bucket on its right can help the next hamster as well.",approach:"Visit each hamster in order. If the last bucket is immediately to its left, it can already eat. Otherwise place a bucket on an empty spot to the right if possible. If the right side is unavailable, try the left. Return −1 if neither side is available. Remember the position of each new bucket and count it once.",hints:["Which spots can feed a hamster? Try putting one bucket between the two hamsters in H.H.","At the next hamster, check whether the bucket you just placed already feeds it. If it does, how many more buckets does this hamster need?","If both sides are empty and the hamster still needs food, choose the right side. Which of the two positions could also feed a hamster farther along the row?"],englishPseudocode:{javascript:`FUNCTION find the fewest buckets that feed every hamster
    Start with zero buckets and no previous bucket position

    Visit every spot from left to right
        If the spot is empty, move on
        If the most recent bucket is immediately to this hamster’s left, move on

        If there is an empty spot immediately to the right
            Place the bucket there so a hamster on its other side can share it
        Otherwise, if there is an empty spot immediately to the left
            Place the bucket there, the only spot this hamster can reach
        Otherwise
            Return minus one because this hamster cannot reach a bucket

        Count the newly placed bucket

    Return the number of buckets placed`,python:`CLASS Solution
    FUNCTION find the fewest buckets that feed every hamster
        Start with zero buckets and no previous bucket position

        Visit every spot from left to right
            If the spot is empty, move on
            If the most recent bucket is immediately to this hamster’s left, move on

            If there is an empty spot immediately to the right
                Place the bucket there so a hamster on its other side can share it
            Otherwise, if there is an empty spot immediately to the left
                Place the bucket there, the only spot this hamster can reach
            Otherwise
                Return minus one because this hamster cannot reach a bucket

            Count the newly placed bucket

        Return the number of buckets placed`},explanation:`When you reach a hungry hamster, every hamster to its left already has food. You must spend at least one new bucket on one of its two neighbors. If both spots are empty, choosing the right one costs the same and can also feed the hamster two spots ahead. The left spot can only help hamsters you have already handled. If just the left spot is available, that placement is forced. If neither spot is available, the row is impossible.

Only the most recent bucket can feed a newly visited hamster from the left. Once you pass that bucket by more than one spot, it is out of reach for the rest of the scan.`,timeComplexity:"O(N)",spaceComplexity:"O(1) auxiliary space",variables:{N:"number of spots in the row, including empty spots and hamsters"},timeComplexityBreakdown:{variables:"N is the length of the hamster row.",phases:[{label:"Start the bucket counter and remember that no bucket has been placed",cost:"O(1)"},{label:"Visit up to N spots and check at most two neighbors per hamster",cost:"O(N)"}],simplifications:["O(1) + O(N) = O(N) in the worst case."],note:"The scan keeps only the current position, the bucket count, and the most recent bucket position. The input string stays intact."},example:`hamsters = ".H.H..H"
Output = 2`,walkthrough:`Use ".H.H..H". The hamsters are at spots 1, 3, and 6. Start with 0 buckets and no previous bucket.

1. Spot 0 is empty. Move on.
2. Spot 1 has a hamster. Both neighbors are empty. Place the first bucket at spot 2 on its right. That bucket can also feed a hamster at spot 3. Count = 1.
3. Spot 2 is a dot in the input. Move on. The saved bucket position is still 2.
4. Spot 3 has a hamster. The bucket at spot 2 is immediately to its left, so this hamster can already eat. Count stays 1.
5. Spot 4 is empty. Move on.
6. Spot 5 is empty. Move on.
7. Spot 6 has a hamster. The bucket at spot 2 is too far away. There is no spot to the right, so place a bucket at spot 5 on the left. Count = 2.
8. The row is finished. Return 2. The bucket at spot 2 feeds hamsters 1 and 3. The bucket at spot 5 feeds hamster 6.

When placement fails, use ".HHH." and start again with 0 buckets.
1. Spot 0 is empty. Move on.
2. Spot 1 has a hamster to its right, so place a bucket at spot 0 on its left. Count = 1.
3. Spot 2 has hamsters on both sides. The bucket at spot 0 is two spots away. Return −1 here.`,pythonWalkthrough:`Use ".H.H..H". The hamsters are at spots 1, 3, and 6. Start with 0 buckets and no previous bucket.

1. Spot 0 is empty. Move on.
2. Spot 1 has a hamster. Both neighbors are empty. Place the first bucket at spot 2 on its right. That bucket can also feed a hamster at spot 3. Count = 1.
3. Spot 2 is a dot in the input. Move on. The saved bucket position is still 2.
4. Spot 3 has a hamster. The bucket at spot 2 is immediately to its left, so this hamster can already eat. Count stays 1.
5. Spot 4 is empty. Move on.
6. Spot 5 is empty. Move on.
7. Spot 6 has a hamster. The bucket at spot 2 is too far away. There is no spot to the right, so place a bucket at spot 5 on the left. Count = 2.
8. The row is finished. Return 2. The bucket at spot 2 feeds hamsters 1 and 3. The bucket at spot 5 feeds hamster 6.

When placement fails, use ".HHH." and start again with 0 buckets.
1. Spot 0 is empty. Move on.
2. Spot 1 has a hamster to its right, so place a bucket at spot 0 on its left. Count = 1.
3. Spot 2 has hamsters on both sides. The bucket at spot 0 is two spots away. Return −1 here.`}],n={id:2086,date:t,comparison:e,solutions:s};export{e as comparison,t as date,n as default,a as id,s as solutions};
