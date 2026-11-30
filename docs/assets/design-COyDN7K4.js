const t={284:{pseudocode:{javascript:`CLASS PeekingIterator
    FUNCTION constructor(iterator)
        Set this object’s iterator to iterator
        Set this object’s buffered to false
    FUNCTION peek()
        If the test for this object’s buffered fails:
            Set this object’s value to the result of next on this object’s iterator
            Set this object’s buffered to true
        Return this object’s value
    FUNCTION next()
        If the test for this object’s buffered fails:
            Return the result of next on this object’s iterator
        Set this object’s buffered to false
        Return this object’s value
    FUNCTION has next()
        Return this object’s buffered if its test succeeds, otherwise the result of has next on this object’s iterator`,python:`CLASS PeekingIterator
    FUNCTION Initialize the object(iterator)
        Set this object’s iterator to iterator
        Start this object’s has peeked at false
        Start this object’s peeked element at no value

    FUNCTION peek()
        If not (this object’s has peeked):
            Set this object’s peeked element to the result of calling next on this object’s iterator with no arguments
            Start this object’s has peeked at true
        Return this object’s peeked element

    FUNCTION next()
        If not (this object’s has peeked):
            Return the result of calling next on this object’s iterator with no arguments
        Set result to this object’s peeked element
        Start this object’s has peeked at false
        Start this object’s peeked element at no value
        Return result

    FUNCTION hasNext()
        Return this object’s has peeked or the result of calling hasNext on this object’s iterator with no arguments`},javascript:{language:"javascript",label:"JavaScript",code:`class PeekingIterator {
    constructor(iterator) {
      this.iterator = iterator;
      this.buffered = false;
    }
    peek() {
      if (!this.buffered) {
        this.value = this.iterator.next();
        this.buffered = true;
      }
      return this.value;
    }
    next() {
      if (!this.buffered) return this.iterator.next();
      this.buffered = false;
      return this.value;
    }
    hasNext() {
      return this.buffered || this.iterator.hasNext();
    }
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"}};export{t as default};
