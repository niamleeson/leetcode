const n={398:{pseudocode:{javascript:`CLASS Solution
    FUNCTION constructor(nums)
        Set this object’s nums to nums
    FUNCTION pick(target)
        Set count to 0
        Set chosen to negative 1
        Scan this object’s nums from first to last, using i as the index:
            If the entry in this object’s nums at i differs from target:
                Move to the next iteration
            Increase count by one
            If the product of a random number from zero up to but excluding one and count rounded down equals 0:
                Set chosen to i
        Return chosen`,python:`FUNCTION Initialize the object(nums)
    Set this object’s nums to nums

FUNCTION pick(target)
    Set n and ans to 0

    For each v in this object’s nums, counting i from 0:
        If v equals target:
            Add 1 to n
            Set x to a random integer from 1 through n
            If x equals n:
                Set ans to i
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`class Solution {
    constructor(nums) { this.nums = nums; }
    pick(target) {
      let count = 0, chosen = -1;
      for (let i = 0; i < this.nums.length; i++) {
        if (this.nums[i] !== target) continue;
        count++;
        if (Math.floor(Math.random() * count) === 0) chosen = i;
      }
      return chosen;
    }
  }`,sourceId:"doocs"},adaptedFrom:"Python 3"}};export{n as default};
