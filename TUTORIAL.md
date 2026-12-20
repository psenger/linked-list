## Example Usage

```javascript
const { LinkedList, Node } = require('@psenger/linked-list')

const ll = new LinkedList()
ll.append('A').append(new Node({ data: 'B' })).append('C')

for (const node of ll.forward) {
  console.log(node.getData())
}
// A
// B
// C

console.log('length =', ll.length)
// length = 3
console.log('head =', ll.getHead().getData())
// head = A
console.log('tail =', ll.getTail().getData())
// tail = C
```
