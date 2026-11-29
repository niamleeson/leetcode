const e=`record is a JSON object with an integer score and optional extra fields. Return a new record whose score is value, preserving every other field and leaving the input untouched.

**Examples**

\`\`\`text
record = {"score": 2, "name": "Jay"}
value = 5
Output = {"score": 5, "name": "Jay"}
\`\`\`

\`\`\`text
record = {"score": 0}
value = 0
Output = {"score": 0}
\`\`\``,o=[{title:"Keep the original score record",intuition:"Copying the outer object gives the update its own place to write.",approach:"Make a shallow copy of the record, assign its replacement score and return the copy.",hints:["Which object should receive the write?"],code:`function solve(record, value) {
    const copy = { ...record };
    copy.score = value;
    return copy;
}`,pythonCode:`def solve(record, value):
    copy = record.copy()
    copy['score'] = value
    return copy`,englishPseudocode:{javascript:`FUNCTION keep the original score record
    Copy all top-level fields into a new record
    Write the replacement score on that new record
    Return it`,python:`FUNCTION keep the original score record
    Copy all top-level fields into a new record
    Write the replacement score on that new record
    Return it`},walkthrough:`1. Start with {score: 2, name: 'Jay'}.
2. Copy both fields.
3. Write score 5 on the copy.
4. Return {score: 5, name: 'Jay'}.
5. The input score stays 2.`,pythonWalkthrough:`1. Start with {score: 2, name: 'Jay'}.
2. Copy both fields.
3. Write score 5 on the copy.
4. Return {score: 5, name: 'Jay'}.
5. The input score stays 2.`,explanation:"Nested values may be shared in a shallow copy because this update only changes one top-level field.",timeComplexity:"O(F)",spaceComplexity:"O(F)",variables:{F:"number of top-level fields"},example:`record = {"score": 2, "name": "Jay"}
value = 5
Output = {"score": 5, "name": "Jay"}`}],n=[{args:[{score:2,name:"Jay"},5],want:{score:5,name:"Jay"}},{args:[{score:0},0],want:{score:0}},{args:[{score:-1,extra:[0]},3],want:{score:3,extra:[0]}}],r={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,r as default,e as descriptionMarkdown,o as solutions};
