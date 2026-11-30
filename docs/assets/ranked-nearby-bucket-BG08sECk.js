const e=`Each bucket of width limit plus one holds at most one earlier value from the current window. Given x and possible entries in its own, left and right buckets (null for absent), decide whether any is within limit of x.

**Examples**

~~~text
x = 4
limit = 2
own = null
left = 2
right = 8
Output = true
~~~

~~~text
x = 5
limit = 2
own = null
left = 0
right = 8
Output = false
~~~`,t=[{args:[4,2,null,2,8],want:!0},{args:[5,2,null,0,8],want:!1},{args:[-2,2,-3,null,null],want:!0}],n=[{title:"Check nearby value buckets",intuition:"Values in one bucket are always close enough. In neighboring buckets the actual difference decides, and more distant buckets cannot fit.",approach:`If the same bucket is occupied, report a match
Check each occupied neighbor's actual distance
If neither neighbor fits, report no match`,hints:["Are two values in adjacent buckets necessarily close enough?"],code:`function solve(x, limit, own, left, right) {
    if (own !== null) return true;
    return [left, right].some(v => v !== null && Math.abs(x - v) <= limit);
}`,pythonCode:`def solve(x, limit, own, left, right):
    if own is not None:
        return True
    return any(v is not None and abs(x - v) <= limit for v in (left, right))`,englishPseudocode:{javascript:`FUNCTION check nearby value buckets
    If the same bucket is occupied, report a match
    Check each occupied neighbor's actual distance
    If neither neighbor fits, report no match`,python:`FUNCTION check nearby value buckets
    If the same bucket is occupied, report a match
    Check each occupied neighbor's actual distance
    If neither neighbor fits, report no match`},walkthrough:"Width three places four in the bucket containing three through five. That bucket is empty. The left bucket holds two, exactly two away from four, so a match exists.",pythonWalkthrough:"Width three places four in the bucket containing three through five. That bucket is empty. The left bucket holds two, exactly two away from four, so a match exists.",explanation:"Values in one bucket are always close enough. In neighboring buckets the actual difference decides, and more distant buckets cannot fit. Width three places four in the bucket containing three through five. That bucket is empty. The left bucket holds two, exactly two away from four, so a match exists.",example:`x = 4
limit = 2
own = null
left = 2
right = 8
Output = true`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],i={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
