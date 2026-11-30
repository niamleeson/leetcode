const n={1021:{pseudocode:{javascript:`FUNCTION remove outer parentheses(s)
    Set res to an empty string
    Set depth to 0
    For each c in s:
        If c equals “(”:
            Increase depth by one
        If depth differs from 1:
            Add c to res
        If c equals “)”:
            Decrease depth by one
    Return res`,python:`FUNCTION removeOuterParentheses(s)
    Collect the answers in an initially empty list called ans
    Start cnt at 0

    For each c in s:
        If c equals "(":
            Add 1 to cnt
            If cnt is greater than 1:
                Append c to ans
        Otherwise:
            Subtract 1 from cnt
            If cnt is greater than 0:
                Append c to ans
    Return ans joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function removeOuterParentheses(s) {
    let res = '';
    let depth = 0;
    for (const c of s) {
        if (c === '(') {
            depth++;
        }
        if (depth !== 1) {
            res += c;
        }
        if (c === ')') {
            depth--;
        }
    }
    return res;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1190:{pseudocode:{javascript:`FUNCTION reverse parentheses(s)
    Set stk to an empty list
    For each c in s:
        If c equals “)”:
            Set t to an empty list
            While the result of at on stk with negative 1 differs from “(”:
                Append the item removed from the end of stk to t
            Remove the last item from stk
            Append all entries of t to stk
        Otherwise:
            Append c to stk
    Return stk joined without a separator`,python:`FUNCTION reverseParentheses(s)
    Start stk as an empty list

    For each c in s:
        If c equals ")":
            Start t as an empty list

            While the last item in stk differs from "(":
                Append the last item removed from stk to t
            Remove the last item from stk
            Append every value from t to stk
        Otherwise:
            Append c to stk
    Return stk joined into text using empty text as the separator`}},1441:{pseudocode:{javascript:`FUNCTION build array(target, n)
    Start ans with no collected answers
    Set cur to 1
    For each x in target:
        While cur is less than x, increasing cur by one after each pass:
            Include “Push” and “Pop” in ans
        Include “Push” in ans
        Increase cur by one
    Return ans`,python:`FUNCTION buildArray(target, n)
    Collect the answers in an initially empty list called ans
    Start cur at 1

    For each x in target:
        While cur is less than x:
            Append every value from a list containing "Push" and "Pop" to ans
            Add 1 to cur
        Append "Push" to ans
        Add 1 to cur
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function buildArray(target, n) {
    const ans = [];
    let cur = 1;
    for (const x of target) {
        for (; cur < x; ++cur) {
            ans.push('Push', 'Pop');
        }
        ans.push('Push');
        ++cur;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1717:{pseudocode:{javascript:`FUNCTION maximum gain(s, x, y)
    Assign simultaneously: a receives “a”, b receives “b”
    If x is less than y:
        Swap x and y
        Swap a and b

    Assign simultaneously: ans receives 0, cnt1 receives 0, cnt2 receives 0
    For each c in s:
        If c equals a:
            Increase cnt1 by one
        Otherwise if c equals b:
            If cnt1:
                Add x to ans
                Decrease cnt1 by one
            Otherwise:
                Increase cnt2 by one
        Otherwise:
            Add the product of the smaller of cnt1 and cnt2 and y to ans
            Set cnt1 to 0
            Set cnt2 to 0
    Add the product of the smaller of cnt1 and cnt2 and y to ans
    Return ans`,python:`FUNCTION maximumGain(s, x, y)
    Set a to "a" and b to "b"
    If x is less than y:
        Swap x and y
        Swap a and b
    Set ans, cnt1, and cnt2 to 0

    For each c in s:
        If c equals a:
            Add 1 to cnt1
        Otherwise, if c equals b:
            If cnt1:
                Add x to ans
                Subtract 1 from cnt1
            Otherwise:
                Add 1 to cnt2
        Otherwise:
            Add the lesser of cnt1 and cnt2 times y to ans
            Set cnt1 and cnt2 to 0
    Add the lesser of cnt1 and cnt2 times y to ans
    Return ans`}},1963:{pseudocode:{javascript:`FUNCTION min swaps(s)
    Set x to 0
    For each c in s:
        If c equals “[”:
            Increase x by one
        Otherwise if x:
            Decrease x by one
    Return (x plus 1) shifted right by 1`,python:`FUNCTION minSwaps(s)
    Start x at 0

    For each c in s:
        If c equals "[":
            Add 1 to x
        Otherwise, if x:
            Subtract 1 from x
    Return (x plus 1) shifted right by 1`},javascript:{language:"javascript",label:"JavaScript",code:`function minSwaps(s) {
    let x = 0;
    for (const c of s) {
        if (c === '[') {
            ++x;
        }
        else if (x) {
            --x;
        }
    }
    return (x + 1) >> 1;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2487:{pseudocode:{javascript:`FUNCTION remove nodes(head)
    Set nums to an empty list
    While head exists, setting head to the node after head after each pass:
        Append the value in head to nums
    Set stk to an empty list
    For each v in nums:
        While stk is not empty and the result of at on stk with negative 1 is less than v:
            Remove the last item from stk
        Append v to stk
    Set dummy to a new ListNode
    Set head to dummy
    For each v in stk:
        Link head to a new ListNode using v as its successor
        Advance head to the next node
    Return the node after dummy`,python:`FUNCTION removeNodes(head)
    Start nums as an empty list

    While head exists:
        Append head’s val to nums
        Advance head by one node
    Start stk as an empty list

    For each v in nums:
        While stk is not empty and the last item in stk is less than v:
            Remove the last item from stk
        Append v to stk
    Set dummy to a new ListNode
    Set head to dummy

    For each v in stk:
        Set head’s next to a new ListNode with v
        Advance head by one node
    Return dummy’s next`},javascript:{language:"javascript",label:"JavaScript",code:`/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */
function removeNodes(head) {
    const nums = [];
    for (; head; head = head.next) {
        nums.push(head.val);
    }
    const stk = [];
    for (const v of nums) {
        while (stk.length && stk.at(-1) < v) {
            stk.pop();
        }
        stk.push(v);
    }
    const dummy = new ListNode();
    head = dummy;
    for (const v of stk) {
        head.next = new ListNode(v);
        head = head.next;
    }
    return dummy.next;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2696:{pseudocode:{javascript:`FUNCTION min length(s)
    Set stk to an empty list
    For each c in s:
        If (the result of at on stk with negative 1 equals “A” and c equals “B”) or (the result of at on stk with negative 1 equals “C” and c equals “D”):
            Remove the last item from stk
        Otherwise:
            Append c to stk
    Return the length of stk`,python:`FUNCTION minLength(s)
    Set stk to a list containing empty text

    For each c in s:
        If (c equals "B" and the last item in stk equals "A") or (c equals "D" and the last item in stk equals "C"):
            Remove the last item from stk
        Otherwise:
            Append c to stk
    Return the last index of stk`}},3174:{pseudocode:{javascript:`FUNCTION clear digits(s)
    Set stk to an empty list
    For each c in s:
        If the test for the result of is na n with the integer read from c fails:
            Remove the last item from stk
        Otherwise:
            Append c to stk
    Return stk joined without a separator`,python:`FUNCTION clearDigits(s)
    Start stk as an empty list

    For each c in s:
        If whether c consists entirely of digits:
            Remove the last item from stk
        Otherwise:
            Append c to stk
    Return stk joined into text using empty text as the separator`},javascript:{language:"javascript",label:"JavaScript",code:`function clearDigits(s) {
    const stk = [];
    for (const c of s) {
        if (!isNaN(parseInt(c))) {
            stk.pop();
        }
        else {
            stk.push(c);
        }
    }
    return stk.join('');
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
