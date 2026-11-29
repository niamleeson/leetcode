const e='The room begins empty. Each event is [action, name], where action is enter or exit. A worker may enter only when the room is empty and may exit only when it owns the room. Return the owner after each event, using null for an empty room. Names are nonempty strings. This is a sequential lock trace.\n\n**Examples**\n\n```text\nevents = [["enter", "A"], ["enter", "B"], ["exit", "B"], ["exit", "A"]]\nOutput = ["A", "A", "A", null]\n```\n\n```text\nevents = [["exit", "A"], ["enter", "B"]]\nOutput = [null, "B"]\n```',n=[{title:"Replay entries and exits at one locked room",intuition:"A lock must remember who owns it in order to check a release.",approach:"Begin with an empty room and no recorded owners. For each event: Admit an entering worker only if the room is free. Release the room only when the exiting worker owns it. Record the resulting owner. Return the recorded sequence.",hints:["A failed event leaves the owner unchanged."],code:`function solve(events) {
    let owner = null;
    const trace = [];
    for (const [action, name] of events) {
        if (action === "enter" && owner === null) owner = name;
        if (action === "exit" && owner === name) owner = null;
        trace.push(owner);
    }
    return trace;
}`,pythonCode:`def solve(events):
    owner = None
    trace = []
    for action, name in events:
        if action == "enter" and owner is None:
            owner = name
        if action == "exit" and owner == name:
            owner = None
        trace.append(owner)
    return trace`,englishPseudocode:{javascript:`FUNCTION Replay entries and exits at one locked room with events
    Begin with an empty room and no recorded owners.
    For each event:
        Admit an entering worker only if the room is free.
        Release the room only when the exiting worker owns it.
        Record the resulting owner.
    Return the recorded sequence.`,python:`FUNCTION Replay entries and exits at one locked room with events
    Begin with an empty room and no recorded owners.
    For each event:
        Admit an entering worker only if the room is free.
        Release the room only when the exiting worker owns it.
        Record the resulting owner.
    Return the recorded sequence.`},walkthrough:`1. A enters the free room. Record A.
2. B tries to enter while A owns it. Record A.
3. B tries to exit without owning it. Record A.
4. A exits. Record null and return ["A", "A", "A", null].`,pythonWalkthrough:`1. A enters the free room. Record A.
2. B tries to enter while A owns it. Record A.
3. B tries to exit without owning it. Record A.
4. A exits. Record null and return ["A", "A", "A", null].`,explanation:"A successful release checks the identity of the owner. This trace exercises the rule on a specified event order; a runtime mutex enforces exclusion between actual workers.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"number of events"},example:`events = [["enter", "A"], ["enter", "B"], ["exit", "B"], ["exit", "A"]]
Output = ["A", "A", "A", null]`}],t=[{args:[[["enter","A"],["enter","B"],["exit","B"],["exit","A"]]],want:["A","A","A",null]},{args:[[["exit","A"],["enter","B"]]],want:[null,"B"]},{args:[[]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
