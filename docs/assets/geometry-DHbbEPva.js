const t={223:{pseudocode:{javascript:`FUNCTION compute area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2)
    Set a to (ax2 minus ax1) times (ay2 minus ay1)
    Set b to (bx2 minus bx1) times (by2 minus by1)
    Set width to the difference between the smaller of ax2 and bx2 and the greater of ax1 and bx1
    Set height to the difference between the smaller of ay2 and by2 and the greater of ay1 and by1
    Return (a plus b) minus (the product of the greater of width and 0 and the greater of height and 0)`,python:`FUNCTION computeArea(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2)
    Set a to (ax2 minus ax1) times (ay2 minus ay1)
    Set b to (bx2 minus bx1) times (by2 minus by1)
    Set width to the lesser of ax2 and bx2 minus the greater of ax1 and bx1
    Set height to the lesser of ay2 and by2 minus the greater of ay1 and by1
    Return (a plus b) minus (the greater of height and 0 times the greater of width and 0)`},javascript:{language:"javascript",label:"JavaScript",code:`function computeArea(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
    const a = (ax2 - ax1) * (ay2 - ay1);
    const b = (bx2 - bx1) * (by2 - by1);
    const width = Math.min(ax2, bx2) - Math.max(ax1, bx1);
    const height = Math.min(ay2, by2) - Math.max(ay1, by1);
    return a + b - Math.max(width, 0) * Math.max(height, 0);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},836:{pseudocode:{javascript:`FUNCTION is rectangle overlap(rec1, rec2)
    Unpack rec1 into x1, y1, x2, y2, in order
    Unpack rec2 into x3, y3, x4, y4, in order
    Return whether the test for y3 is at least y2 or y4 is at most y1 or x3 is at least x2 or x4 is at most x1 fails`,python:`FUNCTION isRectangleOverlap(rec1, rec2)
    Unpack rec1 into x1, y1, x2, and y2, in order
    Unpack rec2 into x3, y3, x4, and y4, in order
    Return not (y3 is at least y2 or y4 is at most y1 or x3 is at least x2 or x4 is at most x1)`},javascript:{language:"javascript",label:"JavaScript",code:`function isRectangleOverlap(rec1, rec2) {
    const [x1, y1, x2, y2] = rec1;
    const [x3, y3, x4, y4] = rec2;
    return !(y3 >= y2 || y4 <= y1 || x3 >= x2 || x4 <= x1);
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"},1266:{pseudocode:{javascript:`FUNCTION min time to visit all points(points)
    Set ans to 0
    For i from 1 up to but excluding the length of points:
        Set dx to the absolute value of the difference between the first entry of the entry in points at i and the first entry of the entry just before position i in points
        Set dy to the absolute value of the difference between the entry in points at i then 1 and the entry in points at (i minus 1) then 1
        Add the greater of dx and dy to ans
    Return ans`,python:`FUNCTION minTimeToVisitAllPoints(points)
    Return the sum of a sequence of the greater of the absolute value of p1 at 0 minus p2 at 0 and the absolute value of p1 at 1 minus p2 at 1, for each p1 and p2 in the result of calling pairwise with points`},javascript:{language:"javascript",label:"JavaScript",code:`function minTimeToVisitAllPoints(points) {
    let ans = 0;
    for (let i = 1; i < points.length; i++) {
        const dx = Math.abs(points[i][0] - points[i - 1][0]);
        const dy = Math.abs(points[i][1] - points[i - 1][1]);
        ans += Math.max(dx, dy);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{t as default};
