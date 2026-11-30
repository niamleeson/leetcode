const e={2619:{pseudocode:{javascript:`FUNCTION read the last value of this array
    If the receiving array is empty, return minus one
    Otherwise return its last stored element`},javascript:{language:"javascript",label:"JavaScript",code:`Array.prototype.last = function () {
    return this.length ? this.at(-1) : -1;
};`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2621:{pseudocode:{javascript:`ASYNCHRONOUS FUNCTION sleep(millis)
    Return a new Promise using the rule taking r and returning the result of set timeout with r and millis`}},2626:{pseudocode:{javascript:`FUNCTION fold an array into one result
    Start with the supplied initial result
    For each value in order
        Use the callback to combine the result so far with this value
    Return the final result, including the initial result for empty input`},javascript:{language:"javascript",label:"JavaScript",code:`function reduce(nums, fn, init) {
    let acc = init;
    for (const x of nums) {
        acc = fn(acc, x);
    }
    return acc;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2629:{pseudocode:{javascript:`FUNCTION compose the supplied functions
    Return a function that accepts a starting value
        Visit the supplied functions from last to first
            Feed the current result to the next function
        Return the last result, or the starting value if there were no functions`},javascript:{language:"javascript",label:"JavaScript",code:`function compose(functions) {
    return function (x) {
        return functions.reduceRight((acc, fn) => fn(acc), x);
    };
}
/**
 * const fn = compose([x => x + 1, x => 2 * x])
 * fn(4) // 9
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2634:{pseudocode:{javascript:`FUNCTION filter an array with a callback
    Begin with an empty result
    Visit each element with its original index
        Ask the callback whether this element qualifies
        If it qualifies, append the original element
    Return the retained elements in order`},javascript:{language:"javascript",label:"JavaScript",code:`function filter(arr, fn) {
    const ans = [];
    for (let i = 0; i < arr.length; ++i) {
        if (fn(arr[i], i)) {
            ans.push(arr[i]);
        }
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2635:{pseudocode:{javascript:`FUNCTION transform each element
    Visit every index in the array
        Give the callback the original value at this index and the index itself
        Replace this slot with the callback result
    Return the transformed array`},javascript:{language:"javascript",label:"JavaScript",code:`function map(arr, fn) {
    for (let i = 0; i < arr.length; ++i) {
        arr[i] = fn(arr[i], i);
    }
    return arr;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2665:{pseudocode:{javascript:`FUNCTION create a counter with a starting value
    Remember the starting value and a separate current value
    Return three methods that share the current value
        Increment increases it by one and returns the new value
        Decrement decreases it by one and returns the new value
        Reset restores and returns the original starting value`},javascript:{language:"javascript",label:"JavaScript",code:`function createCounter(init) {
    let val = init;
    return {
        increment() {
            return ++val;
        },
        decrement() {
            return --val;
        },
        reset() {
            return (val = init);
        },
    };
}
/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2667:{pseudocode:{javascript:`FUNCTION create a greeting function
    Return a new function
        Whenever called, return the text Hello World regardless of the supplied arguments`},javascript:{language:"javascript",label:"JavaScript",code:`function createHelloWorld() {
    return function (...args) {
        return 'Hello World';
    };
}
/**
 * const f = createHelloWorld();
 * f(); // "Hello World"
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2703:{pseudocode:{javascript:`FUNCTION count supplied arguments
    Gather all the arguments from this call
    Return how many arguments were provided, including any explicit missing-value argument`},javascript:{language:"javascript",label:"JavaScript",code:`function argumentsLength(...args) {
    return args.length;
}
/**
 * argumentsLength(1, 2, 3); // 3
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2704:{pseudocode:{javascript:`FUNCTION expect(val)
    Return a record with to be set to rule 1 and not to be set to rule 2
        FUNCTION rule 1(expected)
            If val differs from expected:
                Raise a new Error using “Not Equal”
            Return true
        FUNCTION rule 2(expected)
            If val equals expected:
                Raise a new Error using “Equal”
            Return true`}}};export{e as default};
