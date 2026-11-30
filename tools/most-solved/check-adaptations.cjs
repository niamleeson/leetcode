const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = path.resolve(__dirname, '../../src/data/most-solved/generated/catalog');
const guides = Object.assign({}, ...fs.readdirSync(dir).map(f => require(path.join(dir, f))));
class ListNode {
  constructor(val = 0, next = null) { this.val = val; this.next = next; }
}

// These examples exercise callbacks, identities, classes and other inputs
// that cannot be passed to a LeetCode entry point as plain JSON arguments.
const examples = [
  [405, '[toHex(-1),toHex(0),toHex(26)]',['ffffffff','0','1a']],
  [414, '[thirdMax([2,2,3,1]),thirdMax([-5,-2])]',[1,-2]],
  [500, 'findWords(["Hello","Alaska","Dad","Peace"])',['Alaska','Dad']],
  [697, 'findShortestSubArray([1,2,2,3,1,4,2])',6],
  [2115, 'findAllRecipes(["bread","sandwich"],[["yeast","flour"],["bread","ham"]],["flour","yeast","ham"])',['bread','sandwich']],
  [2685, 'countCompleteComponents(6,[[0,1],[1,2],[0,2],[3,4]])',3],
  [1089, 'const a=[1,0,2,3,0,4,5,0]; duplicateZeros(a); a',[1,0,0,2,3,0,0,4]],
  [950, 'deckRevealedIncreasing([17,13,11,2,3,5,7])',[2,13,3,11,5,17,7]],
  [501, 'findMode({val:2,left:{val:1},right:{val:2}})',[2]],
  [1372, 'longestZigZag({val:1,left:{val:2,right:{val:3,left:{val:4}}}})',3],
  [398, 'const rng=[0,0.8,0.1]; Math.random=()=>rng.shift(); new Solution([7,7,1,7]).pick(7)',3],
  [650, '[minSteps(1),minSteps(7),minSteps(12)]',[0,7,7]],
  [811, 'subdomainVisits(["3 a.b.com","2 b.com"]).sort()',['3 a.b.com','5 b.com','5 com']],
  [1816, 'truncateSentence("we read one word",2)','we read'],
  [284, 'const a=[0,5]; const p=new PeekingIterator({next:()=>a.shift(),hasNext:()=>a.length>0}); [p.peek(),p.peek(),p.next(),p.next(),p.hasNext()]',[0,0,0,5,false]],
  [594, 'findLHS([1,3,2,2,5,2,3,7])', 5],
  [628, 'maximumProduct([-7,-6,1,2,3])', 126],
  [707, 'const list = new MyLinkedList(); list.addAtHead(2); list.addAtTail(5); list.addAtIndex(1,3); list.deleteAtIndex(0); [list.get(0),list.get(1),list.get(2)]', [3,5,-1]],
  [836, 'isRectangleOverlap([0,0,2,2],[2,0,4,2])', false],
  [948, 'bagOfTokensScore([100,200,300,400],200)', 2],
  [1052, 'maxSatisfied([1,0,1,2,1,1,7,5],[0,1,0,1,0,1,0,1],3)', 16],
  [1379, 'const a={val:7}, b={val:7}; const x={val:7}, y={val:7}; getTargetCopy({left:a,right:b},{left:x,right:y},b) === y', true],
  [1570, 'new SparseVector([0,3,0,2]).dotProduct(new SparseVector([1,4,5,0]))',12],
  [1603, 'const p=new ParkingSystem(1,0,1); [p.addCar(2),p.addCar(1),p.addCar(1),p.addCar(3)]',[false,true,false,true]],
  [1650, 'const root={val:0,parent:null}; const a={val:1,parent:root}; lowestCommonAncestor(a,{val:1,parent:root}) === root', true],
  [1861, 'rotateTheBox([["#",".","*","."]])',[["."],["#"],["*"],["."]]],
  [1945, 'getLucky("iiii",1)',36],
  [2073, 'timeRequiredToBuy([2,3,2],2)',6],
  [2619, '[[0,null,6].last(),[].last()]',[6,-1]],
  [2626, 'reduce([2,3],(sum,x)=>sum*x,4)',24],
  [2629, 'compose([x=>x+2,x=>x*3])(5)',17],
  [2634, 'filter([8,1,4],(value,index)=>value>index)',[8,4]],
  [2635, 'map([3,3],(value,index)=>value+index)',[3,4]],
  [2665, 'const c=createCounter(5); [c.increment(),c.increment(),c.reset(),c.decrement()]',[6,7,5,4]],
  [2769, 'theMaximumAchievableX(4,3)',10],
  [2966, 'divideArray([6,2,3,1,4,5],2)',[[1,2,3],[4,5,6]]],
  [3151, 'isArraySpecial([2,1,4,4])',false],
  [3174, 'clearDigits("abc32")','a'],
  [3190, 'minimumOperations([1,2,3,4])',3],
  [3217, 'const list=modifiedList([2],new ListNode(1,new ListNode(2,new ListNode(3)))); [list.val,list.next.val,list.next.next]',[1,3,null]],
  [3289, 'getSneakyNumbers([0,1,2,1,0]).sort()',[0,1]],
  [3658, 'gcdOfOddEvenSums(4)',4],
  [3731, 'findMissingElements([5,2,3])',[4]],
  [3870, '[countCommas(999),countCommas(1001)]',[0,2]],
  [3875, 'uniformArray([1,2,7])',true],
];
for (const [id, exercise, expected] of examples) {
  const code = guides[id].javascript.code;
  const actual = vm.runInNewContext(code + '\n' + exercise, { ListNode }, { timeout: 1500 });
  assert.deepEqual(JSON.parse(JSON.stringify(actual)), expected, 'JavaScript application #' + id);
}
console.log(examples.length + ' JavaScript adaptation examples passed.');
