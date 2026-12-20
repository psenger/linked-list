# Linked List

_Zero-dependency Doubly Linked List for Node.js_

> A Linked List is a collection of elements whose order is not determined by physical placement in
> memory, but rather by each element pointing to its next and previous elements.

[![js-standard-style](https://img.shields.io/badge/code%20style-standard-brightgreen.svg)](https://standardjs.com)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D22.0.0-brightgreen.svg)](https://nodejs.org/)

<!--START_SECTION:toc-->

## Table of contents
- [Linked List](#linked-list)
  * [Installation Instructions](#installation-instructions)
  * [API](#api)
    + [Classes](#classes)
    + [LinkedList](#linkedlist)
      - [new LinkedList([data])](#new-linkedlistdata)
      - [linkedList.length ⇒ number](#linkedlistlength-%E2%87%92-number)
      - [linkedList.forward ⇒ [Iterable.&lt;Node&gt;](#Node)](#linkedlistforward-%E2%87%92-iterableltnodegt%23node)
      - [linkedList.reverse ⇒ [Iterable.&lt;Node&gt;](#Node)](#linkedlistreverse-%E2%87%92-iterableltnodegt%23node)
      - [linkedList.clear()](#linkedlistclear)
      - [linkedList.setHead(newHead)](#linkedlistsetheadnewhead)
      - [linkedList.getHead() ⇒ null \| [Node](#Node)](#linkedlistgethead-%E2%87%92-null--node%23node)
      - [linkedList.setTail(newTail)](#linkedlistsettailnewtail)
      - [linkedList.getTail() ⇒ null \| [Node](#Node)](#linkedlistgettail-%E2%87%92-null--node%23node)
      - [linkedList.prepend(data) ⇒ [LinkedList](#LinkedList)](#linkedlistprependdata-%E2%87%92-linkedlist%23linkedlist)
      - [linkedList.prependAll(values) ⇒ [LinkedList](#LinkedList)](#linkedlistprependallvalues-%E2%87%92-linkedlist%23linkedlist)
      - [linkedList.append(data) ⇒ [LinkedList](#LinkedList)](#linkedlistappenddata-%E2%87%92-linkedlist%23linkedlist)
      - [linkedList.appendAll(values) ⇒ [LinkedList](#LinkedList)](#linkedlistappendallvalues-%E2%87%92-linkedlist%23linkedlist)
      - [linkedList.find(predicate, [options]) ⇒ [Array.&lt;SurroundingNodes&gt;](#LinkedList..SurroundingNodes)](#linkedlistfindpredicate-options-%E2%87%92-arrayltsurroundingnodesgt%23linkedlistsurroundingnodes)
      - [LinkedList~LinkedListPredicate ⇒ boolean](#linkedlistlinkedlistpredicate-%E2%87%92-boolean)
      - [LinkedList~SurroundingNodes : Object](#linkedlistsurroundingnodes--object)
    + [Node](#node)
      - [new Node([props])](#new-nodeprops)
      - [node.getData() ⇒ \* \| null](#nodegetdata-%E2%87%92---null)
      - [node.setData(data)](#nodesetdatadata)
      - [node.getNext() ⇒ [Node](#Node) \| null](#nodegetnext-%E2%87%92-node%23node--null)
      - [node.setNext(node)](#nodesetnextnode)
      - [node.getPrev() ⇒ [Node](#Node) \| null](#nodegetprev-%E2%87%92-node%23node--null)
      - [node.setPrev(node)](#nodesetprevnode)
      - [Node~NodeOption : Object](#nodenodeoption--object)
  * [Example Usage](#example-usage)
  * [State Diagrams](#state-diagrams)
  * [Contributing](#contributing)
  * [Deployment Steps](#deployment-steps)
  * [License](#license)

<!--END_SECTION:toc-->

<!--START_SECTION:file:INSTALLATION.md-->
## Installation Instructions

Requires **Node.js `>=22.0.0`**.

```bash
npm install @psenger/linked-list
```

or

```bash
yarn add @psenger/linked-list
```

or

```bash
pnpm add @psenger/linked-list
```

<!--END_SECTION:file:INSTALLATION.md-->

<!--START_SECTION:jsdoc-->
## API

### Classes

<table>
  <thead>
    <tr>
      <th>Global</th><th>Description</th>
    </tr>
  </thead>
  <tbody>
<tr>
    <td><a href="#LinkedList">LinkedList</a></td>
    <td><p>Linked List - Constructed with either a data value (which will be wrapped in a Node) or a
Node with data in it already. Alternatively, you can construct the Linked List with no
parameters.</p>
</td>
    </tr>
<tr>
    <td><a href="#Node">Node</a></td>
    <td><p>Node, the internal class used within the linked list to assist in linking elements.</p>
</td>
    </tr>
</tbody>
</table>

<a name="LinkedList"></a>

### LinkedList
Linked List - Constructed with either a data value (which will be wrapped in a Node) or a
Node with data in it already. Alternatively, you can construct the Linked List with no
parameters.

**Kind**: global class  

* [LinkedList](#LinkedList)
    * [new LinkedList([data])](#new_LinkedList_new)
    * _instance_
        * [.length](#LinkedList+length) ⇒ <code>number</code>
        * [.forward](#LinkedList+forward) ⇒ [<code>Iterable.&lt;Node&gt;</code>](#Node)
        * [.reverse](#LinkedList+reverse) ⇒ [<code>Iterable.&lt;Node&gt;</code>](#Node)
        * [.clear()](#LinkedList+clear)
        * [.setHead(newHead)](#LinkedList+setHead)
        * [.getHead()](#LinkedList+getHead) ⇒ <code>null</code> \| [<code>Node</code>](#Node)
        * [.setTail(newTail)](#LinkedList+setTail)
        * [.getTail()](#LinkedList+getTail) ⇒ <code>null</code> \| [<code>Node</code>](#Node)
        * [.prepend(data)](#LinkedList+prepend) ⇒ [<code>LinkedList</code>](#LinkedList)
        * [.prependAll(values)](#LinkedList+prependAll) ⇒ [<code>LinkedList</code>](#LinkedList)
        * [.append(data)](#LinkedList+append) ⇒ [<code>LinkedList</code>](#LinkedList)
        * [.appendAll(values)](#LinkedList+appendAll) ⇒ [<code>LinkedList</code>](#LinkedList)
        * [.find(predicate, [options])](#LinkedList+find) ⇒ [<code>Array.&lt;SurroundingNodes&gt;</code>](#LinkedList..SurroundingNodes)
    * _inner_
        * [~LinkedListPredicate](#LinkedList..LinkedListPredicate) ⇒ <code>boolean</code>
        * [~SurroundingNodes](#LinkedList..SurroundingNodes) : <code>Object</code>

<a name="new_LinkedList_new"></a>

#### new LinkedList([data])
Create a LinkedList.


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [data] | [<code>Node</code>](#Node) \| <code>\*</code> \| <code>undefined</code> \| <code>null</code> | <code></code> | A Node, any data value, undefined, or null. |

<a name="LinkedList+length"></a>

#### linkedList.length ⇒ <code>number</code>
Determine the length of the linked list. The linked list can be altered by means outside
the control of the LinkedList object, thereby bypassing any functions on this object.
Therefore, the length is calculated by iterating over every value in the list, which can be
expensive to execute if the list is large.

**Kind**: instance property of [<code>LinkedList</code>](#LinkedList)  
**Returns**: <code>number</code> - The length of the linked list.  
<a name="LinkedList+forward"></a>

#### linkedList.forward ⇒ [<code>Iterable.&lt;Node&gt;</code>](#Node)
A forward iterable through the Linked List from head to tail.

**Kind**: instance property of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>Iterable.&lt;Node&gt;</code>](#Node) - Forward iterable yielding each Node.  
**Example**  
```js
const { LinkedList } = require('@psenger/linked-list')
const ll = new LinkedList()
ll.appendAll(['A', 'B', 'E', 'F'])
for (const node of ll.forward) {
  console.log(node.getData())
}
// A
// B
// E
// F
ll.clear()
ll.appendAll([1, 2, 3, 4])
const y = Array.from(ll.forward, node => node.getData()).filter(v => v % 2 === 0)
console.log(y)
// [ 2, 4 ]
```
<a name="LinkedList+reverse"></a>

#### linkedList.reverse ⇒ [<code>Iterable.&lt;Node&gt;</code>](#Node)
A reverse iterable through the Linked List from tail to head.

**Kind**: instance property of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>Iterable.&lt;Node&gt;</code>](#Node) - Reverse iterable yielding each Node.  
**Example**  
```js
const { LinkedList } = require('@psenger/linked-list')
const ll = new LinkedList()
ll.appendAll(['A', 'B', 'E', 'F'])
for (const node of ll.reverse) {
  console.log(node.getData())
}
// F
// E
// B
// A
ll.clear()
ll.appendAll([1, 2, 3, 4])
const y = Array.from(ll.reverse, node => node.getData()).filter(v => v % 2 === 0)
console.log(y)
// [ 4, 2 ]
```
<a name="LinkedList+clear"></a>

#### linkedList.clear()
Clear all out the values. Resetting the Linked List.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
<a name="LinkedList+setHead"></a>

#### linkedList.setHead(newHead)
Set the head, to either a new value, which will be encapsulated as a new Node, or by passing a
Node. Either way, the Node's next and previous values will be modified and the value or
node that is passed becomes the new head. Consequently, passing either null or undefined,
will result in clearing the entire linked list.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  

| Param | Type | Description |
| --- | --- | --- |
| newHead | <code>Object</code> \| [<code>Node</code>](#Node) \| <code>null</code> \| <code>undefined</code> | the new head, supporting either a Node, or data. |

<a name="LinkedList+getHead"></a>

#### linkedList.getHead() ⇒ <code>null</code> \| [<code>Node</code>](#Node)
Get the Head of this Linked List.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: <code>null</code> \| [<code>Node</code>](#Node) - - The head, or null.  
<a name="LinkedList+setTail"></a>

#### linkedList.setTail(newTail)
Set the tail to either a new value, which will be encapsulated as a new Node, or by passing a
Node. Either way, the Node's next and previous values will be modified and the value or
node that is passed becomes the new tail. Consequently, passing either null or undefined
will result in clearing the entire linked list.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  

| Param | Type | Description |
| --- | --- | --- |
| newTail | <code>\*</code> \| [<code>Node</code>](#Node) \| <code>null</code> \| <code>undefined</code> | The new tail, supporting either a Node or data. |

<a name="LinkedList+getTail"></a>

#### linkedList.getTail() ⇒ <code>null</code> \| [<code>Node</code>](#Node)
Get the tail of this Linked List.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: <code>null</code> \| [<code>Node</code>](#Node) - The tail, or null.  
<a name="LinkedList+prepend"></a>

#### linkedList.prepend(data) ⇒ [<code>LinkedList</code>](#LinkedList)
Prepend a new Node or data to the head. Warning: passing null will clear the Linked List.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>LinkedList</code>](#LinkedList) - A reference to this object allowing chaining.  

| Param | Type | Description |
| --- | --- | --- |
| data | <code>\*</code> \| [<code>Node</code>](#Node) \| <code>null</code> \| <code>undefined</code> | Passing either a Node or data; null will reset the Linked List. |

**Example**  
```js
const { LinkedList, Node } = require('@psenger/linked-list')
const ll = new LinkedList()
const nn = new Node()
nn.setData('C')
ll.prepend('A').prepend(new Node({ data: 'B' })).prepend(nn)
for (const node of ll.forward) {
  console.log(node.getData())
}
console.log('length =', ll.length)
ll.prepend(null)
console.log('length =', ll.length)
// C
// B
// A
// length = 3
// length = 0
```
<a name="LinkedList+prependAll"></a>

#### linkedList.prependAll(values) ⇒ [<code>LinkedList</code>](#LinkedList)
Prepend all the values from left to right of the iterable passed in.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>LinkedList</code>](#LinkedList) - A reference to this object allowing chaining.  

| Param | Type | Description |
| --- | --- | --- |
| values | <code>Iterable</code> | Iterable values to prepend to the head; can be either data or a Node. |

**Example**  
```js
const { LinkedList, Node } = require('@psenger/linked-list')
const ll = new LinkedList()
ll.prependAll(['A', new Node({ data: 'B' }), 'C'])
for (const node of ll.forward) {
  console.log(node.getData())
}
// C
// B
// A
```
<a name="LinkedList+append"></a>

#### linkedList.append(data) ⇒ [<code>LinkedList</code>](#LinkedList)
Append a new Node or data to the tail. Warning: passing null will clear the Linked List.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>LinkedList</code>](#LinkedList) - A reference to this object allowing chaining.  

| Param | Type | Description |
| --- | --- | --- |
| data | <code>\*</code> \| [<code>Node</code>](#Node) \| <code>null</code> \| <code>undefined</code> | Passing either a Node or data; null will reset the Linked List. |

**Example**  
```js
const { LinkedList, Node } = require('@psenger/linked-list')
const ll = new LinkedList()
const nn = new Node()
nn.setData('C')
ll.append('A').append(new Node({ data: 'B' })).append(nn)
for (const node of ll.forward) {
  console.log(node.getData())
}
console.log('length =', ll.length)
ll.append(null)
console.log('length =', ll.length)
// A
// B
// C
// length = 3
// length = 0
```
<a name="LinkedList+appendAll"></a>

#### linkedList.appendAll(values) ⇒ [<code>LinkedList</code>](#LinkedList)
Append all the values from left to right of the iterable passed in.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>LinkedList</code>](#LinkedList) - A reference to this object allowing chaining.  

| Param | Type | Description |
| --- | --- | --- |
| values | <code>Iterable</code> | Iterable values to append to the tail; can be either data or a Node. |

**Example**  
```js
const { LinkedList, Node } = require('@psenger/linked-list')
const ll = new LinkedList()
const nn = new Node()
nn.setData('C')
ll
  .appendAll(['A', new Node({ data: 'B' })])
  .appendAll([nn])
for (const node of ll.forward) {
  console.log(node.getData())
}
// A
// B
// C
```
<a name="LinkedList+find"></a>

#### linkedList.find(predicate, [options]) ⇒ [<code>Array.&lt;SurroundingNodes&gt;</code>](#LinkedList..SurroundingNodes)
Find provides a call back that can be used to select nodes from the Linked List.

**Kind**: instance method of [<code>LinkedList</code>](#LinkedList)  
**Returns**: [<code>Array.&lt;SurroundingNodes&gt;</code>](#LinkedList..SurroundingNodes) - matching nodes  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| predicate | [<code>LinkedListPredicate</code>](#LinkedList..LinkedListPredicate) |  |  |
| [options] | <code>Object</code> | <code>{iterator:this.forward, once: true}</code> |  |
| [options.iterator] | <code>Iterator</code> | <code>this.forward</code> | The iterator to use, defaults to forward. |
| [options.once] | <code>Boolean</code> | <code>true</code> | Indicates if the iteration is to halt if found once. |

**Example**  
```js
const ll = new LinkedList();
const evenCallBack = (cn,pn,nn,iteration,hitCount,linkedList) => cn.getData() % 2 === 0;
ll.appendAll([1,2,3,4])
const results = ll.find(evenCallBack,{once:false}).map(({currentNode})=>currentNode?.getData());
console.log('Even values=', results);
// Even values= [ 2, 4 ]
ll.clear();
const findIt = (value) => (cn,pn,nn,iteration,hitCount,linkedList) => cn.getData() === value;
ll.appendAll(['A','B', 'C','D']) // insert Z between B and C
const [ { previousNode, currentNode, nextNode } ] = ll.find(findIt('B'),{once:true});
console.log('previousNode', previousNode?.getData());
// previousNode A
console.log('currentNode', currentNode?.getData());
// currentNode B
console.log('nextNode', nextNode?.getData());
// nextNode C
const newNode = new Node();
newNode.setData('Z');
currentNode?.setNext( newNode );
nextNode?.setPrev( newNode );
newNode.setPrev( currentNode );
newNode.setNext( nextNode );
console.log('---- Forward ----');
for ( let node of ll.forward ) {
   console.log(node.getData());
}
// ---- Forward ----
// A
// B
// Z
// C
// D
console.log('---- Reverse ----');
for ( let node of ll.reverse ) {
   console.log(node.getData());
}
// ---- Reverse ----
// D
// C
// Z
// B
// A
```
<a name="LinkedList..LinkedListPredicate"></a>

#### LinkedList~LinkedListPredicate ⇒ <code>boolean</code>
Callback, used by find to predicate nodes, in the Linked List.

**Kind**: inner typedef of [<code>LinkedList</code>](#LinkedList)  
**Returns**: <code>boolean</code> - true indicates a match and will collect matching node(s)  

| Param | Type | Description |
| --- | --- | --- |
| currentNode | <code>null</code> \| [<code>Node</code>](#Node) | The current Node |
| previousNode | <code>null</code> \| [<code>Node</code>](#Node) | The previous Node |
| nextNode | <code>null</code> \| [<code>Node</code>](#Node) | The next Node |
| iteration | <code>number</code> | Iteration number |
| hitCount | <code>number</code> | A running count of all the evaluated predicates that matched true. |
| scope | [<code>LinkedList</code>](#LinkedList) | The LinkedList Object. |

<a name="LinkedList..SurroundingNodes"></a>

#### LinkedList~SurroundingNodes : <code>Object</code>
**Kind**: inner typedef of [<code>LinkedList</code>](#LinkedList)  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| previousNode | <code>null</code> \| [<code>Node</code>](#Node) | previous node |
| currentNode | <code>null</code> \| [<code>Node</code>](#Node) | current node |
| nextNode | <code>null</code> \| [<code>Node</code>](#Node) | next node |

<a name="Node"></a>

### Node
Node, the internal class used within the linked list to assist in linking elements.

**Kind**: global class  

* [Node](#Node)
    * [new Node([props])](#new_Node_new)
    * _instance_
        * [.getData()](#Node+getData) ⇒ <code>\*</code> \| <code>null</code>
        * [.setData(data)](#Node+setData)
        * [.getNext()](#Node+getNext) ⇒ [<code>Node</code>](#Node) \| <code>null</code>
        * [.setNext(node)](#Node+setNext)
        * [.getPrev()](#Node+getPrev) ⇒ [<code>Node</code>](#Node) \| <code>null</code>
        * [.setPrev(node)](#Node+setPrev)
    * _inner_
        * [~NodeOption](#Node..NodeOption) : <code>Object</code>

<a name="new_Node_new"></a>

#### new Node([props])
Create a Node.


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [props] | [<code>NodeOption</code>](#Node..NodeOption) | <code>{data:null,next:null,prev:null}</code> | The options to pass to the constructor. |
| [props.data] | <code>\*</code> \| <code>null</code> | <code></code> | The data to store. |
| [props.next] | [<code>Node</code>](#Node) \| <code>null</code> | <code></code> | The next node, or null. |
| [props.prev] | [<code>Node</code>](#Node) \| <code>null</code> | <code></code> | The previous node, or null. |

<a name="Node+getData"></a>

#### node.getData() ⇒ <code>\*</code> \| <code>null</code>
Get the data from this node, which can be whatever you want.

**Kind**: instance method of [<code>Node</code>](#Node)  
**Returns**: <code>\*</code> \| <code>null</code> - The data stored here.  
<a name="Node+setData"></a>

#### node.setData(data)
Set the data in this node.

**Kind**: instance method of [<code>Node</code>](#Node)  

| Param | Type | Description |
| --- | --- | --- |
| data | <code>\*</code> \| <code>null</code> | The data to store. |

<a name="Node+getNext"></a>

#### node.getNext() ⇒ [<code>Node</code>](#Node) \| <code>null</code>
Get the next node; null indicates that it is the end.

**Kind**: instance method of [<code>Node</code>](#Node)  
**Returns**: [<code>Node</code>](#Node) \| <code>null</code> - The next node.  
<a name="Node+setNext"></a>

#### node.setNext(node)
Set the next node; null indicates the end.

**Kind**: instance method of [<code>Node</code>](#Node)  

| Param | Type | Description |
| --- | --- | --- |
| node | [<code>Node</code>](#Node) \| <code>null</code> | The next node. |

<a name="Node+getPrev"></a>

#### node.getPrev() ⇒ [<code>Node</code>](#Node) \| <code>null</code>
Get the previous node. The value null indicates the start has been reached.

**Kind**: instance method of [<code>Node</code>](#Node)  
**Returns**: [<code>Node</code>](#Node) \| <code>null</code> - The previous node.  
<a name="Node+setPrev"></a>

#### node.setPrev(node)
Set the previous node; null indicates the start.

**Kind**: instance method of [<code>Node</code>](#Node)  

| Param | Type | Description |
| --- | --- | --- |
| node | [<code>Node</code>](#Node) \| <code>null</code> | The previous node. |

<a name="Node..NodeOption"></a>

#### Node~NodeOption : <code>Object</code>
A Node constructor option object.

**Kind**: inner typedef of [<code>Node</code>](#Node)  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| data | <code>\*</code> \| <code>null</code> | Any kind of data you want to store. |
| next | [<code>Node</code>](#Node) \| <code>null</code> | Next node. |
| prev | [<code>Node</code>](#Node) \| <code>null</code> | Previous node. |


<!--END_SECTION:jsdoc-->

<!--START_SECTION:file:TUTORIAL.md-->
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

<!--END_SECTION:file:TUTORIAL.md-->

## State Diagrams

See [GRAPH.MD](./GRAPH.MD) for Mermaid state diagrams of the internal head/tail and node pointer structure.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting an issue or pull request.

## Deployment Steps

These are notes for releasing and publishing to npm. If you manage multiple npm identities with `npmrc` (`npm i -g npmrc`), switch to the `public` profile (`npmrc public`) before publishing.

* Create and merge a pull request from `dev` to `main`
* Check out `main` and pull the latest changes
* Bump the version, build `dist/`, update `CHANGELOG.md`, and push the tag:
  ```bash
  npm version <patch|minor|major> -m "Release v%s"
  ```
* Create a GitHub Release for the pushed tag
* Publish the package to npm:
  ```bash
  npm publish --access public
  ```
* Switch back to `dev`, merge `main` into `dev`, and push `dev` to `origin`

## License

<!--START_SECTION:file:LICENSE-->
MIT License

Copyright (c) 2021 Philip A Senger

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

<!--END_SECTION:file:LICENSE-->

MIT © [psenger](https://github.com/psenger)
