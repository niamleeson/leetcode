const e='One record contains nonnegative integer quantity and unit price, separated by a comma. Return the numeric cost of that line item. Both fields and their product fit in a signed 32-bit integer.\n\n**Examples**\n\n```text\nrecord = "4,3"\nOutput = 12\n```\n\n```text\nrecord = "0,12"\nOutput = 0\n```',t=[{title:"Price a packed line item",intuition:"Separate decoding from calculation. Once the fields are numbers, the record has the same meaning as two ordinary inputs.",approach:"Read the quantity and price fields from the two sides of the separator. Multiply their numeric values and return the item cost.",hints:["Multiplying quantity and price is the step after parsing."],code:`function solve(record) {
    const [quantity, price] = record.split(",").map(Number);
    return quantity * price;
}`,pythonCode:`def solve(record):
    quantity, price = map(int, record.split(","))
    return quantity * price`,englishPseudocode:{javascript:`FUNCTION Price a packed line item with record
    Read the quantity and price fields from the two sides of the separator.
    Multiply their numeric values and return the item cost.`,python:`FUNCTION Price a packed line item with record
    Read the quantity and price fields from the two sides of the separator.
    Multiply their numeric values and return the item cost.`},walkthrough:`1. The record "4,3" holds quantity 4 and unit price 3.
2. Four items at 3 each cost 12. Return 12.`,pythonWalkthrough:`1. The record "4,3" holds quantity 4 and unit price 3.
2. Four items at 3 each cost 12. Return 12.`,explanation:"Parsing gives each field an explicit meaning before applying the operation for the record.",timeComplexity:"O(C)",spaceComplexity:"O(C)",variables:{C:"number of characters in the record"},example:`record = "4,3"
Output = 12`}],n=[{args:["4,3"],want:12},{args:["0,12"],want:0},{args:["10,7"],want:70}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
