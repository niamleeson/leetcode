const n={646:{pseudocode:{javascript:`FUNCTION find longest chain(pairs)
    Sort pairs in place from smallest to largest by each entry’s second field
    Assign simultaneously: ans receives 0, pre receives negative infinity
    For each a, b in pairs:
        If pre is less than a:
            Increase ans by one
            Set pre to b
    Return ans`,python:`FUNCTION findLongestChain(pairs)
    Sort pairs in place in ascending order, ordering each x by x at 1
    Set ans to 0 and pre to negative inf

    For each a and b in pairs:
        If pre is less than a:
            Add 1 to ans
            Set pre to b
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findLongestChain(pairs) {
    pairs.sort((a, b) => a[1] - b[1]);
    let [ans, pre] = [0, -Infinity];
    for (const [a, b] of pairs) {
        if (pre < a) {
            ++ans;
            pre = b;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},948:{pseudocode:{javascript:`FUNCTION bag of tokens score(tokens, power)
    Sort tokens in place from smallest to largest
    Assign simultaneously: i receives 0, j receives the last index of tokens
    Assign simultaneously: ans receives 0, score receives 0
    While i is at most j:
        If power is at least the entry in tokens at i:
            Subtract the entry in tokens at (the value of i before increasing it by one) from power
            Update ans only if the value of score after increasing it by one is larger
        Otherwise if score:
            Add the entry in tokens at (the value of j before decreasing it by one) to power
            Decrease score by one
        Otherwise:
            Stop this loop
    Return ans`,python:`FUNCTION bagOfTokensScore(tokens, power)
    Sort tokens in place in ascending order
    Set ans and score to 0
    Set i to 0 and j to the last index of tokens

    While i is at most j:
        If power is at least tokens at i:
            Subtract tokens at i from power
            Set score to score plus 1 and i to i plus 1 together, using the old values
            Keep score as ans if it is larger than the current value
        Otherwise, if score:
            Add tokens at j to power
            Set score to score minus 1 and j to j minus 1 together, using the old values
        Otherwise:
            Exit this loop
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function bagOfTokensScore(tokens, power) {
    tokens.sort((a, b) => a - b);
    let [i, j] = [0, tokens.length - 1];
    let [ans, score] = [0, 0];
    while (i <= j) {
        if (power >= tokens[i]) {
            power -= tokens[i++];
            ans = Math.max(ans, ++score);
        }
        else if (score) {
            power += tokens[j--];
            score--;
        }
        else {
            break;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1221:{pseudocode:{javascript:`FUNCTION balanced string split(s)
    Set ans to 0
    Set l to 0
    For each c in s:
        If c equals “L”:
            Increase l by one
        Otherwise:
            Decrease l by one
        If l equals 0:
            Increase ans by one
    Return ans`,python:`FUNCTION balancedStringSplit(s)
    Set ans and l to 0

    For each c in s:
        If c equals "L":
            Add 1 to l
        Otherwise:
            Subtract 1 from l
        If l equals 0:
            Add 1 to ans
    Return ans`}},1710:{pseudocode:{javascript:`FUNCTION maximum units(box types, truck size)
    Sort box types in place using the rule taking _, a and __, b and returning b minus a
    Set ans to 0
    For each count, size in box types:
        Add the product of the smaller of truck size and count and size to ans
        Subtract count from truck size
        If truck size is less than 0:
            Stop this loop
    Return ans`,python:`FUNCTION maximumUnits(box types, truck size)
    Start ans at 0

    For each a and b in a sorted copy of box types in ascending order, ordering each x by negative x at 1:
        Add b times the lesser of truck size and a to ans
        Subtract a from truck size
        If truck size is at most 0:
            Exit this loop
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function maximumUnits(boxTypes, truckSize) {
    boxTypes.sort(([_, a], [__, b]) => b - a);
    let ans = 0;
    for (const [count, size] of boxTypes) {
        ans += Math.min(truckSize, count) * size;
        truckSize -= count;
        if (truckSize < 0) {
            break;
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1833:{pseudocode:{javascript:`FUNCTION max ice cream(costs, coins)
    Sort costs in place from smallest to largest
    Set n to the length of costs
    For i from 0 up to but excluding n:
        If coins is less than the entry in costs at i:
            Return i
        Subtract the entry in costs at i from coins
    Return n`,python:`FUNCTION maxIceCream(costs, coins)
    Sort costs in place in ascending order

    For each c in costs, counting i from 0:
        If coins is less than c:
            Return i
        Subtract c from coins
    Return the length of costs`}},2144:{pseudocode:{javascript:`FUNCTION minimum cost(cost)
    Sort cost in place from smallest to largest
    Set ans to 0
    Set i to the last index of cost
    While i is at least 0, setting i to i minus 3 after each pass:
        Add the entry in cost at i to ans
        If i:
            Add the entry just before position i in cost to ans
    Return ans`,python:`FUNCTION minimumCost(cost)
    Sort cost in place in descending order
    Return the sum of cost minus the sum of the portion of cost starting at 2 stepping by 3`},javascript:{language:"javascript",label:"JavaScript",code:`function minimumCost(cost) {
    cost.sort((a, b) => a - b);
    let ans = 0;
    for (let i = cost.length - 1; i >= 0; i -= 3) {
        ans += cost[i];
        if (i) {
            ans += cost[i - 1];
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2864:{pseudocode:{javascript:`FUNCTION maximum odd binary number(s)
    Set cnt to the length of s minus the length of s with every match for “1” replaced by an empty string
    Return (the sum of “1” repeated cnt minus 1 times and “0” repeated the length of s minus cnt times) plus “1”`,python:`FUNCTION maximumOddBinaryNumber(s)
    Set cnt to the number of occurrences of "1" in s
    Return (("1" times (cnt minus 1)) plus ((the length of s minus cnt) times "0")) plus "1"`},javascript:{language:"javascript",label:"JavaScript",code:`function maximumOddBinaryNumber(s) {
    const cnt = s.length - s.replace(/1/g, '').length;
    return '1'.repeat(cnt - 1) + '0'.repeat(s.length - cnt) + '1';
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
