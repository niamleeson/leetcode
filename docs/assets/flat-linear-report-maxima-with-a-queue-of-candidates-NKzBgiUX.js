const e=`Return the maximum in every complete window of positive width. Maintain candidates in decreasing order of value. The implementation may retain earlier storage slots for simpler indexing.

**Examples**

\`\`\`text
nums = [2, 1, 4]
width = 2
Output = [2, 4]
\`\`\`

\`\`\`text
nums = [2, 2, 1]
width = 2
Output = [2, 2]
\`\`\``,n=[{title:"Report maxima with a queue of candidates",intuition:"A later value at least as large as an older one outlives it and prevents it from being a future winner.",approach:"For each arriving index. Return the recorded maxima.",hints:["Where does the largest nonexpired candidate sit?"],code:`function solve(nums, width) {
    const q = [];
    const out = [];
    let head = 0;
    for (let r = 0; r < nums.length; r++) {
        while (head < q.length && q[head] <= r - width) {
            head += 1;
        }
        while (q.length > head && nums[q.at(-1)] <= nums[r]) {
            q.pop();
        }
        q.push(r);
        if (r + 1 >= width) {
            out.push(nums[q[head]]);
        }
    }
    return out;
}`,pythonCode:`def solve(nums, width):
    q, out = [], []
    head = 0
    for r in range(len(nums)):
        while head < len(q) and q[head] <= r - width:
            head += 1
        while len(q) > head and nums[q[-1]] <= nums[r]:
            q.pop()
        q.append(r)
        if r + 1 >= width:
            out.append(nums[q[head]])
    return out`,englishPseudocode:{javascript:`FUNCTION report maxima with a queue of candidates
    For each arriving index:
        Pass expired candidates at the front
        Discard smaller or equal candidates at the back
        Append the incoming index
        When a full window exists, record the front value
    Return the recorded maxima`,python:`FUNCTION report maxima with a queue of candidates
    For each arriving index:
        Pass expired candidates at the front
        Discard smaller or equal candidates at the back
        Append the incoming index
        When a full window exists, record the front value
    Return the recorded maxima`},walkthrough:`1. For [2,1,4] and width 2, retain indices 0 then 1, with 2 at the front. Record 2.
2. At index 2, expire index 0. The incoming 4 dominates 1, so discard index 1 and append 2.
3. The front now holds 4. Return [2,4].`,pythonWalkthrough:`1. For [2,1,4] and width 2, retain indices 0 then 1, with 2 at the front. Record 2.
2. At index 2, expire index 0. The incoming 4 dominates 1, so discard index 1 and append 2.
3. The front now holds 4. Return [2,4].`,explanation:"Each index joins once and passes the active boundary at most once. Old array slots before the head account for the linear storage bound.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of readings; space includes the queue storage and the output"},example:`nums = [2, 1, 4]
width = 2
Output = [2, 4]`}],t=[{args:[[2,1,4],2],want:[2,4]},{args:[[2,2,1],2],want:[2,2]},{args:[[],1],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
