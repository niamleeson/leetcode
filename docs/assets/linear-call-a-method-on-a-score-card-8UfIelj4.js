const e="Create a card that stores one integer score and has a method for reading it. Call that method and return its result.\n\n**Examples**\n\n```text\nvalue = 7\nOutput = 7\n```\n\n```text\nvalue = 0\nOutput = 0\n```",t=[{title:"Call a method on a score card",intuition:"A method can read the particular object that received the call.",approach:"Store the score when creating the card. Define a shared read method and call it on the card.",hints:["If two cards share one method, where should their individual scores live?"],code:`function solve(value) {
    class Card {
        constructor(score) { this.score = score; }
        read() { return this.score; }
    }
    const card = new Card(value);
    return card.read();
}`,pythonCode:`def solve(value):
    class Card:
        def __init__(self, score):
            self.score = score
        def read(self):
            return self.score
    card = Card(value)
    return card.read()`,englishPseudocode:{javascript:`FUNCTION call a method on a score card
    Define a card:
        When created, store its own score
        When asked to read, return this card's score
    Create a card with the supplied value
    Ask the card to read its score and return it`,python:`FUNCTION call a method on a score card
    Define a card:
        When created, store its own score
        When asked to read, return this card's score
    Create a card with the supplied value
    Ask the card to read its score and return it`},walkthrough:`1. Create a card with score 7.
2. Calling its read method passes that card as the receiver.
3. The method reads its stored 7.
4. Return 7.`,pythonWalkthrough:`1. Create a card with score 7.
2. Calling its read method passes that card as the receiver.
3. The method reads its stored 7.
4. Return 7.`,explanation:"The method belongs to the class, while each card keeps its own score. JavaScript resolves this method on the prototype.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 7
Output = 7`}],a=[{args:[7],want:7},{args:[0],want:0},{args:[-2],want:-2}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
