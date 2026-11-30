const e={495:{pseudocode:{javascript:`FUNCTION find poisoned duration(time series, duration)
    Set n to the length of time series
    Set ans to duration
    For i from 1 up to but excluding n:
        Add the smaller of duration and the difference between the entry in time series at i and the entry just before position i in time series to ans
    Return ans`,python:`FUNCTION findPoisonedDuration(time series, duration)
    Set ans to duration

    For each a and b in the result of calling pairwise with time series:
        Add the lesser of duration and (b minus a) to ans
    Return ans`},javascript:{language:"javascript",label:"JavaScript",code:`function findPoisonedDuration(timeSeries, duration) {
    const n = timeSeries.length;
    let ans = duration;
    for (let i = 1; i < n; ++i) {
        ans += Math.min(duration, timeSeries[i] - timeSeries[i - 1]);
    }
    return ans;
}`,sourceId:"doocs"},adaptedFrom:"TypeScript"}};export{e as default};
