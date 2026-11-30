const n={707:{pseudocode:{javascript:`CLASS LinkNode
    FUNCTION constructor(val, next defaulting to nothing)
        Set the value in this object to val
        Link this object to next as its successor
CLASS MyLinkedList
    FUNCTION constructor()
        Set this object’s head to nothing
    FUNCTION get(index)
        If this object’s head equals nothing:
            Return negative 1
        Set cur to this object’s head
        Set idx cur to 0
        While idx cur is less than index:
            If the node after cur equals nothing:
                Return negative 1
            Advance cur to the next node
            Increase idx cur by one
        Return the value in cur
    FUNCTION add at head(val)
        Set this object’s head to a new LinkNode using val and this object’s head
    FUNCTION add at tail(val)
        Set new node to a new LinkNode using val
        If this object’s head equals nothing:
            Set this object’s head to new node
            Return to the caller
        Set cur to this object’s head
        While the node after cur differs from nothing:
            Advance cur to the next node
        Link cur to new node as its successor
    FUNCTION add at index(index, val)
        If index is at most 0:
            Return the result of add at head on this object with val
        Set dummy to a new LinkNode using 0 and this object’s head
        Set cur to dummy
        Set idx cur to 0
        While idx cur is less than index:
            If the node after cur equals nothing:
                Return to the caller
            Advance cur to the next node
            Increase idx cur by one
        Link cur to a new LinkNode using val and the node after cur if its test succeeds, otherwise nothing as its successor
    FUNCTION delete at index(index)
        If index equals 0:
            Set this object’s head to the node after this object’s head if its test succeeds, otherwise an empty dictionary
            Return to the caller
        Set dummy to a new LinkNode using 0 and this object’s head
        Set cur to dummy
        Set idx cur to 0
        While idx cur is less than index:
            If the node after cur equals nothing:
                Return to the caller
            Advance cur to the next node
            Increase idx cur by one
        Link cur to the node after the node after cur if its test succeeds, otherwise an empty dictionary as its successor`,python:`CLASS MyLinkedList
    FUNCTION Initialize the object()
        Set this object’s dummy to a new ListNode
        Start this object’s cnt at 0

    FUNCTION get(index)
        If index is negative or index is at least this object’s cnt:
            Return negative 1
        Set cur to this object’s dummy’s next

        Repeat index times:
            Advance cur by one node
        Return cur’s val

    FUNCTION addAtHead(val)
        Call addAtIndex with index set to 0 and val

    FUNCTION addAtTail(val)
        Call addAtIndex with index set to this object’s cnt and val

    FUNCTION addAtIndex(index, val)
        If index is greater than this object’s cnt:
            Return to the caller
        Set pre to this object’s dummy

        Repeat index times:
            Advance pre by one node
        Set pre’s next to a new ListNode with val and pre’s next
        Add 1 to this object’s cnt

    FUNCTION deleteAtIndex(index)
        If index is at least this object’s cnt:
            Return to the caller
        Set pre to this object’s dummy

        Repeat index times:
            Advance pre by one node
        Set t to pre’s next
        Set pre’s next to t’s next
        Start t’s next at no value
        Subtract 1 from this object’s cnt`},javascript:{language:"javascript",label:"JavaScript",code:`class LinkNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}
class MyLinkedList {
    constructor() {
        this.head = null;
    }
    get(index) {
        if (this.head == null) {
            return -1;
        }
        let cur = this.head;
        let idxCur = 0;
        while (idxCur < index) {
            if (cur.next == null) {
                return -1;
            }
            cur = cur.next;
            idxCur++;
        }
        return cur.val;
    }
    addAtHead(val) {
        this.head = new LinkNode(val, this.head);
    }
    addAtTail(val) {
        const newNode = new LinkNode(val);
        if (this.head == null) {
            this.head = newNode;
            return;
        }
        let cur = this.head;
        while (cur.next != null) {
            cur = cur.next;
        }
        cur.next = newNode;
    }
    addAtIndex(index, val) {
        if (index <= 0) {
            return this.addAtHead(val);
        }
        const dummy = new LinkNode(0, this.head);
        let cur = dummy;
        let idxCur = 0;
        while (idxCur < index) {
            if (cur.next == null) {
                return;
            }
            cur = cur.next;
            idxCur++;
        }
        cur.next = new LinkNode(val, cur.next || null);
    }
    deleteAtIndex(index) {
        if (index == 0) {
            this.head = (this.head || {}).next;
            return;
        }
        const dummy = new LinkNode(0, this.head);
        let cur = dummy;
        let idxCur = 0;
        while (idxCur < index) {
            if (cur.next == null) {
                return;
            }
            cur = cur.next;
            idxCur++;
        }
        cur.next = (cur.next || {}).next;
    }
}
/**
 * Your MyLinkedList object will be instantiated and called as such:
 * var obj = new MyLinkedList()
 * var param_1 = obj.get(index)
 * obj.addAtHead(val)
 * obj.addAtTail(val)
 * obj.addAtIndex(index,val)
 * obj.deleteAtIndex(index)
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},3217:{pseudocode:{javascript:`FUNCTION modified list(nums, head)
    Set s to a set initialized from nums
    Set dummy to a new ListNode using 0 and head
    Set pre to dummy
    While the node after pre:
        If s contains the value in the node after pre:
            Link pre to the node after the node after pre as its successor
        Otherwise:
            Advance pre to the next node
    Return the node after dummy`,python:`FUNCTION modifiedList(nums, head)
    Use a set of the distinct values in nums as s
    Set pre and dummy to a new ListNode with next set to head

    While pre’s next exists:
        If pre’s next’s val is in s:
            Set pre’s next to pre’s next’s next
        Otherwise:
            Advance pre by one node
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
function modifiedList(nums, head) {
    const s = new Set(nums);
    const dummy = new ListNode(0, head);
    for (let pre = dummy; pre.next;) {
        if (s.has(pre.next.val)) {
            pre.next = pre.next.next;
        }
        else {
            pre = pre.next;
        }
    }
    return dummy.next;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
