const e={933:{pseudocode:{javascript:`FUNCTION RecentCounter()
    Start this object’s q with no entries waiting to be processed

FUNCTION the RecentCounter type’s ping(t)
    Add t at the back of this object’s q to process later
    While the first entry of this object’s q is less than (t minus 3000):
        Remove the first item from this object’s q
    Return the length of this object’s q`,python:`CLASS RecentCounter
    FUNCTION Initialize the object()
        Start this object’s q as an empty double-ended queue

    FUNCTION ping(t)
        Append t to this object’s q

        While this object’s q at 0 is less than t minus 3000:
            Remove the first item from this object’s q
        Return the length of this object’s q`}},950:{pseudocode:{javascript:`FUNCTION deck revealed increasing(deck)
    Keep a copy of deck sorted from largest to smallest as cards
    Set n to the length of cards
    Set ring to a list with n slots
    Set head to 0
    Set size to 0
    For each card in cards:
        If size is greater than 0:
            Set tail to the remainder of ((head plus size) minus 1) divided by n
            Set head to the remainder of ((head minus 1) plus n) divided by n
            Set the entry in ring at head to the entry in ring at tail
        Set head to the remainder of ((head minus 1) plus n) divided by n
        Set the entry in ring at head to card
        Increase size by one
    Return the portion of ring from head through the end followed by the portion of ring from 0 up to but excluding head`,python:`FUNCTION deckRevealedIncreasing(deck)
    Start q as an empty double-ended queue

    For each v in a sorted copy of deck in descending order:
        If q is not empty:
            Add the last item removed from q to the front of q
        Add v to the front of q
    Return a list of the values in q`},javascript:{language:"javascript",label:"JavaScript",code:`function deckRevealedIncreasing(deck) {
    const cards = [...deck].sort((a, b) => b - a);
    const n = cards.length, ring = Array(n);
    let head = 0, size = 0;
    for (const card of cards) {
      if (size > 0) {
        const tail = (head + size - 1) % n;
        head = (head - 1 + n) % n;
        ring[head] = ring[tail];
      }
      head = (head - 1 + n) % n;
      ring[head] = card;
      size++;
    }
    return ring.slice(head).concat(ring.slice(0, head));
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"},2073:{pseudocode:{javascript:`FUNCTION time required to buy(tickets, k)
    Set ans to 0
    Set n to the length of tickets
    For i from 0 up to but excluding n:
        Add the smaller of the entry in tickets at i and the entry in tickets at k if i is at most k, otherwise the difference between the entry in tickets at k and 1 to ans
    Return ans`,python:`FUNCTION timeRequiredToBuy(tickets, k)
    Start ans at 0

    For each x in tickets, counting i from 0:
        Add the lesser of x and (tickets at k if i is at most k, otherwise tickets at k minus 1) to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function timeRequiredToBuy(tickets, k) {
    let ans = 0;
    const n = tickets.length;
    for (let i = 0; i < n; ++i) {
        ans += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{e as default};
