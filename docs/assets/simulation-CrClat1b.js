const n={989:{pseudocode:{javascript:`FUNCTION add to array form(num, k)
    Start ans with no collected answers
    Set i to the last index of num
    While i is at least 0 or k is greater than 0, decreasing i by one after each pass:
        Add the entry in num at i if i is at least 0, otherwise 0 to k
        Include the remainder of k divided by 10 in ans
        Set k to k divided by 10 rounded down
    Return ans reversed in place`,python:`FUNCTION addToArrayForm(num, k)
    Collect the answers in an initially empty list called ans
    Set i to the last index of num

    While i is at least 0 or k is nonzero:
        Add 0 if i is negative, otherwise num at i to k
        Unpack the quotient rounded down and the remainder when dividing k by 10 into k and x, in order
        Append x to ans
        Move i one position back
    Return ans in reverse order`},javascript:{language:"javascript",label:"JavaScript",code:`function addToArrayForm(num, k) {
    const ans = [];
    for (let i = num.length - 1; i >= 0 || k > 0; --i) {
        k += i >= 0 ? num[i] : 0;
        ans.push(k % 10);
        k = Math.floor(k / 10);
    }
    return ans.reverse();
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1404:{pseudocode:{javascript:`FUNCTION num steps(s)
    Set ans to 0
    Set carry to false
    For i from the last index of s down to but excluding 0:
        Set c to the entry in s at i
        If carry:
            If c equals “0”:
                Set c to “1”
                Set carry to false
            Otherwise:
                Set c to “0”
        If c equals “1”:
            Increase ans by one
            Set carry to true
        Increase ans by one
    If carry:
        Increase ans by one
    Return ans`,python:`FUNCTION numSteps(s)
    Start carry at false
    Start ans at 0

    For each c in the portion of s stopping before 0 stepping by negative 1:
        If carry:
            If c equals "0":
                Start c at "1"
                Change carry to false
            Otherwise:
                Change c to "0"
        If c equals "1":
            Add 1 to ans
            Change carry to true
        Add 1 to ans
    If carry:
        Add 1 to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function numSteps(s) {
    let ans = 0;
    let carry = false;
    for (let i = s.length - 1; i > 0; i--) {
        let c = s[i];
        if (carry) {
            if (c === '0') {
                c = '1';
                carry = false;
            }
            else {
                c = '0';
            }
        }
        if (c === '1') {
            ans++;
            carry = true;
        }
        ans++;
    }
    if (carry) {
        ans++;
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1603:{pseudocode:{javascript:`CLASS ParkingSystem
    FUNCTION constructor(big, medium, small)
        Set this object’s cnt to a list containing 0, big, medium and small
    FUNCTION add car(car type)
        If the entry in this object’s cnt at car type equals 0:
            Return false
        Decrease the entry in this object’s cnt at car type by one
        Return true`,python:`CLASS ParkingSystem
    FUNCTION Initialize the object(big, medium, small)
        Set this object’s cnt to a list containing 0, big, medium, and small

    FUNCTION addCar(car type)
        If this object’s cnt at car type equals 0:
            Return false
        Subtract 1 from this object’s cnt at car type
        Return true`},javascript:{language:"javascript",label:"JavaScript",code:`class ParkingSystem {
    constructor(big, medium, small) {
        this.cnt = [0, big, medium, small];
    }
    addCar(carType) {
        if (this.cnt[carType] === 0) {
            return false;
        }
        this.cnt[carType]--;
        return true;
    }
}
/**
 * Your ParkingSystem object will be instantiated and called as such:
 * var obj = new ParkingSystem(big, medium, small)
 * var param_1 = obj.addCar(carType)
 */`,sourceId:"doocs"},adaptedFrom:"TypeScript"},2011:{pseudocode:{javascript:`FUNCTION final value after operations(operations)
    Return the result of combining entries of operations using the rule taking acc and op and returning acc plus (1 if the entry in op at 1 equals “+”, otherwise negative 1), starting with 0`,python:`FUNCTION finalValueAfterOperations(operations)
    Return the sum of a sequence of 1 if s at 1 equals "+", otherwise negative 1, for each s in operations`}},2769:{pseudocode:{javascript:`FUNCTION the maximum achievable x(num, t)
    Return num plus (t times 2)`,python:`FUNCTION theMaximumAchievableX(num, t)
    Return num plus (t times 2)`},javascript:{language:"javascript",label:"JavaScript",code:`function theMaximumAchievableX(num, t) {
    return num + t * 2;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{n as default};
