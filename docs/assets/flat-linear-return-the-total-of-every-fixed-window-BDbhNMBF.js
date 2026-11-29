const t=`Return all consecutive sums of positive width, from left to right. Return an empty list if the width exceeds the row length.

**Examples**

\`\`\`text
nums = [4, -1, 2]
width = 2
Output = [3, 1]
\`\`\`

\`\`\`text
nums = [1]
width = 2
Output = []
\`\`\``,e=[{title:"Return the total of every fixed window",intuition:"Once one complete sum is known, a slide uses only the incoming and outgoing values.",approach:"Add each newly encountered value. Once the window would be too long, remove its outgoing value. Whenever a full window exists, record its total. Return every recorded total.",hints:["When has the first complete window arrived?"],code:`function solve(nums, width) {
    const out = [];
    let total = 0;
    for (let right = 0; right < nums.length; right++) {
        total += nums[right];
        if (right >= width) {
            total -= nums[right - width];
        }
        if (right + 1 >= width) {
            out.push(total);
        }
    }
    return out;
}`,pythonCode:`def solve(nums, width):
    out = []
    total = 0
    for right in range(len(nums)):
        total += nums[right]
        if right >= width:
            total -= nums[right - width]
        if right + 1 >= width:
            out.append(total)
    return out`,englishPseudocode:{javascript:`FUNCTION return the total of every fixed window
    Add each newly encountered value
    Once the window would be too long, remove its outgoing value
    Whenever a full window exists, record its total
    Return every recorded total`,python:`FUNCTION return the total of every fixed window
    Add each newly encountered value
    Once the window would be too long, remove its outgoing value
    Whenever a full window exists, record its total
    Return every recorded total`},walkthrough:`1. For [4,−1,2] and width 2, add 4 but record nothing yet.
2. Add −1, so record 3. Add 2 and remove 4, so record 1.
3. Return [3,1].`,pythonWalkthrough:`1. For [4,−1,2] and width 2, add 4 but record nothing yet.
2. Add −1, so record 3. Add 2 and remove 4, so record 1.
3. Return [3,1].`,explanation:"After any needed removal the running sum describes exactly the last width entries.",timeComplexity:"O(N)",spaceComplexity:"O(W)",variables:{N:"number of input entries",W:"number of returned windows"},example:`nums = [4, -1, 2]
width = 2
Output = [3, 1]`}],n=[{args:[[4,-1,2],2],want:[3,1]},{args:[[1],2],want:[]},{args:[[],1],want:[]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
