'use strict';

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

/*
 * Copyright (c) 2021, Philip A Senger (https://github.com/psenger/linked-list/blob/main/LICENSE)
 */

var Node_1;
var hasRequiredNode;

function requireNode () {
	if (hasRequiredNode) return Node_1;
	hasRequiredNode = 1;

	/**
	 * A Node constructor option object.
	 * @typedef {Object} Node~NodeOption
	 * @property {*|null} data - Any kind of data you want to store.
	 * @property {Node|null} next - Next node.
	 * @property {Node|null} prev - Previous node.
	 */

	/**
	 * Node, the internal class used within the linked list to assist in linking elements.
	 */
	class Node {
	  /**
	   * Create a Node.
	   * @param {Node~NodeOption} [props={data:null,next:null,prev:null}] - The options to pass to the constructor.
	   * @param {*|null} [props.data=null] - The data to store.
	   * @param {Node|null} [props.next=null] - The next node, or null.
	   * @param {Node|null} [props.prev=null] - The previous node, or null.
	   */
	  constructor (props) {
	    this._data = props?.data || null;
	    this._next = props?.next || null;
	    this._prev = props?.prev || null;
	  }

	  /**
	   * Get the data from this node, which can be whatever you want.
	   * @return {*|null} The data stored here.
	   */
	  getData () {
	    return this._data
	  }

	  /**
	   * Set the data in this node.
	   * @param {*|null} data - The data to store.
	   */
	  setData (data) {
	    this._data = data;
	  }

	  /**
	   * Get the next node; null indicates that it is the end.
	   * @return {Node|null} The next node.
	   */
	  getNext () {
	    return this._next
	  }

	  /**
	   * Set the next node; null indicates the end.
	   * @param {Node|null} node - The next node.
	   */
	  setNext (node) {
	    this._next = node;
	  }

	  /**
	   * Get the previous node. The value null indicates the start has been reached.
	   * @return {Node|null} The previous node.
	   */
	  getPrev () {
	    return this._prev
	  }

	  /**
	   * Set the previous node; null indicates the start.
	   * @param {Node|null} node - The previous node.
	   */
	  setPrev (node) {
	    this._prev = node;
	  }
	}

	Node_1 = Node;
	return Node_1;
}

var LinkedList_1;
var hasRequiredLinkedList;

function requireLinkedList () {
	if (hasRequiredLinkedList) return LinkedList_1;
	hasRequiredLinkedList = 1;
	const Node = requireNode();

	const isNill = (value) => value === null || value === undefined;
	const not = (fn) => (...args) => !fn(...args);
	const isSet = not(isNill);

	/**
	 * Linked List - Constructed with either a data value (which will be wrapped in a Node) or a
	 * Node with data in it already. Alternatively, you can construct the Linked List with no
	 * parameters.
	 */
	class LinkedList {
	  /**
	   * Create a LinkedList.
	   * @param {Node|*|undefined|null} [data=null] - A Node, any data value, undefined, or null.
	   */
	  constructor (data) {
	    this._head = null;
	    this._tail = null;
	    let newNode = null;
	    if (isSet(data) && data instanceof Node) {
	      newNode = data;
	    } else if (isSet(data)) {
	      newNode = new Node({ data, next: this._head, prev: null });
	    }
	    this._head = newNode;
	    this._tail = newNode;
	    this._head?.next?.(this._tail);
	    this._tail?.prev?.(this._head);
	  }

	  /**
	   * Clear all out the values. Resetting the Linked List.
	   */
	  clear () {
	    this._head = null;
	    this._tail = null;
	  }

	  /**
	   * Determine the length of the linked list. The linked list can be altered by means outside
	   * the control of the LinkedList object, thereby bypassing any functions on this object.
	   * Therefore, the length is calculated by iterating over every value in the list, which can be
	   * expensive to execute if the list is large.
	   * @return {number} The length of the linked list.
	   */
	  get length () {
	    let count = 0;
	    let node = this._head;
	    while (isSet(node)) {
	      count++;
	      node = node.getNext();
	    }
	    return count
	  }

	  /**
	   * Set the head, to either a new value, which will be encapsulated as a new Node, or by passing a
	   * Node. Either way, the Node's next and previous values will be modified and the value or
	   * node that is passed becomes the new head. Consequently, passing either null or undefined,
	   * will result in clearing the entire linked list.
	   * @param {Object|Node|null|undefined} newHead - the new head, supporting either a Node, or data.
	   */
	  setHead (newHead) {
	    if (isSet(newHead) && newHead instanceof Node) {
	      newHead.setNext(this._head);
	      newHead.setPrev(null);
	      this._head?.setPrev(newHead);
	      this._head = newHead;
	      if (isNill(this._tail)) {
	        this._tail = newHead;
	      }
	    } else if (isSet(newHead)) {
	      const nn = new Node({ data: newHead, next: this._head, prev: null });
	      this._head?.setPrev(nn);
	      this._head = nn;
	      if (isNill(this._tail)) {
	        this._tail = nn;
	      }
	    } else {
	      this.clear();
	    }
	  }

	  /**
	   * Get the Head of this Linked List.
	   * @return {null|Node} - The head, or null.
	   */
	  getHead () {
	    return this._head
	  }

	  /**
	   * Set the tail to either a new value, which will be encapsulated as a new Node, or by passing a
	   * Node. Either way, the Node's next and previous values will be modified and the value or
	   * node that is passed becomes the new tail. Consequently, passing either null or undefined
	   * will result in clearing the entire linked list.
	   * @param {*|Node|null|undefined} newTail - The new tail, supporting either a Node or data.
	   */
	  setTail (newTail) {
	    if (isSet(newTail) && newTail instanceof Node) {
	      newTail.setNext(null);
	      newTail.setPrev(this._tail);
	      this._tail?.setNext(newTail);
	      this._tail = newTail;
	      if (isNill(this._head)) {
	        this._head = newTail;
	      }
	    } else if (isSet(newTail)) {
	      const nn = new Node({ data: newTail, next: null, prev: this._tail });
	      this._tail?.setNext(nn);
	      this._tail = nn;
	      if (isNill(this._head)) {
	        this._head = nn;
	      }
	    } else {
	      this.clear();
	    }
	  }

	  /**
	   * Get the tail of this Linked List.
	   * @return {null|Node} The tail, or null.
	   */
	  getTail () {
	    return this._tail
	  }

	  /**
	   * Prepend a new Node or data to the head. Warning: passing null will clear the Linked List.
	   * @param {*|Node|null|undefined} data - Passing either a Node or data; null will reset
	   * the Linked List.
	   * @return {LinkedList} A reference to this object allowing chaining.
	   * @example
	   * const { LinkedList, Node } = require('@psenger/linked-list')
	   * const ll = new LinkedList()
	   * const nn = new Node()
	   * nn.setData('C')
	   * ll.prepend('A').prepend(new Node({ data: 'B' })).prepend(nn)
	   * for (const node of ll.forward) {
	   *   console.log(node.getData())
	   * }
	   * console.log('length =', ll.length)
	   * ll.prepend(null)
	   * console.log('length =', ll.length)
	   * // C
	   * // B
	   * // A
	   * // length = 3
	   * // length = 0
	   */
	  prepend (data) {
	    this.setHead(data);
	    return this
	  }

	  /**
	   * Prepend all the values from left to right of the iterable passed in.
	   * @param {Iterable} values - Iterable values to prepend to the head; can be either data or a Node.
	   * @return {LinkedList} A reference to this object allowing chaining.
	   * @example
	   * const { LinkedList, Node } = require('@psenger/linked-list')
	   * const ll = new LinkedList()
	   * ll.prependAll(['A', new Node({ data: 'B' }), 'C'])
	   * for (const node of ll.forward) {
	   *   console.log(node.getData())
	   * }
	   * // C
	   * // B
	   * // A
	   */
	  prependAll (values) {
	    for (const value of values || []) {
	      this.prepend(value);
	    }
	    return this
	  }

	  /**
	   * Append a new Node or data to the tail. Warning: passing null will clear the Linked List.
	   * @param {*|Node|null|undefined} data - Passing either a Node or data; null will reset the Linked List.
	   * @return {LinkedList} A reference to this object allowing chaining.
	   * @example
	   * const { LinkedList, Node } = require('@psenger/linked-list')
	   * const ll = new LinkedList()
	   * const nn = new Node()
	   * nn.setData('C')
	   * ll.append('A').append(new Node({ data: 'B' })).append(nn)
	   * for (const node of ll.forward) {
	   *   console.log(node.getData())
	   * }
	   * console.log('length =', ll.length)
	   * ll.append(null)
	   * console.log('length =', ll.length)
	   * // A
	   * // B
	   * // C
	   * // length = 3
	   * // length = 0
	   */
	  append (data) {
	    this.setTail(data);
	    return this
	  }

	  /**
	   * Append all the values from left to right of the iterable passed in.
	   * @param {Iterable} values - Iterable values to append to the tail; can be either data or a Node.
	   * @return {LinkedList} A reference to this object allowing chaining.
	   * @example
	   * const { LinkedList, Node } = require('@psenger/linked-list')
	   * const ll = new LinkedList()
	   * const nn = new Node()
	   * nn.setData('C')
	   * ll
	   *   .appendAll(['A', new Node({ data: 'B' })])
	   *   .appendAll([nn])
	   * for (const node of ll.forward) {
	   *   console.log(node.getData())
	   * }
	   * // A
	   * // B
	   * // C
	   */
	  appendAll (values) {
	    for (const value of values || []) {
	      this.append(value);
	    }
	    return this
	  }

	  /**
	   * A forward iterable through the Linked List from head to tail.
	   * @return {Iterable<Node>} Forward iterable yielding each Node.
	   * @example
	   * const { LinkedList } = require('@psenger/linked-list')
	   * const ll = new LinkedList()
	   * ll.appendAll(['A', 'B', 'E', 'F'])
	   * for (const node of ll.forward) {
	   *   console.log(node.getData())
	   * }
	   * // A
	   * // B
	   * // E
	   * // F
	   * ll.clear()
	   * ll.appendAll([1, 2, 3, 4])
	   * const y = Array.from(ll.forward, node => node.getData()).filter(v => v % 2 === 0)
	   * console.log(y)
	   * // [ 2, 4 ]
	   */
	  get forward () {
	    const self = this;
	    return {
	      name: 'forward',
	      [Symbol.iterator] () {
	        return {
	          current: self._head,
	          next () {
	            if (this.current === null) {
	              return { done: true }
	            }
	            const value = this.current;
	            this.current = this.current.getNext();
	            return { done: false, value }
	          }
	        }
	      }
	    }
	  }

	  /**
	   * A reverse iterable through the Linked List from tail to head.
	   * @return {Iterable<Node>} Reverse iterable yielding each Node.
	   * @example
	   * const { LinkedList } = require('@psenger/linked-list')
	   * const ll = new LinkedList()
	   * ll.appendAll(['A', 'B', 'E', 'F'])
	   * for (const node of ll.reverse) {
	   *   console.log(node.getData())
	   * }
	   * // F
	   * // E
	   * // B
	   * // A
	   * ll.clear()
	   * ll.appendAll([1, 2, 3, 4])
	   * const y = Array.from(ll.reverse, node => node.getData()).filter(v => v % 2 === 0)
	   * console.log(y)
	   * // [ 4, 2 ]
	   */
	  get reverse () {
	    const self = this;
	    return {
	      name: 'reverse',
	      [Symbol.iterator] () {
	        return {
	          current: self._tail,
	          next () {
	            if (this.current === null) {
	              return { done: true }
	            }
	            const value = this.current;
	            this.current = this.current.getPrev();
	            return { done: false, value }
	          }
	        }
	      }
	    }
	  }

	  /**
	   * Find provides a call back that can be used to select nodes from the Linked List.
	   * @param {LinkedList~LinkedListPredicate} predicate
	   * @param {Object} [options={iterator:this.forward, once: true}]
	   * @param {Iterator} [options.iterator=this.forward] - The iterator to use, defaults to forward.
	   * @param {Boolean} [options.once=true] - Indicates if the iteration is to halt if found once.
	   * @return {LinkedList~SurroundingNodes[]} matching nodes
	   * @example
	   * const ll = new LinkedList();
	   * const evenCallBack = (cn,pn,nn,iteration,hitCount,linkedList) => cn.getData() % 2 === 0;
	   * ll.appendAll([1,2,3,4])
	   * const results = ll.find(evenCallBack,{once:false}).map(({currentNode})=>currentNode?.getData());
	   * console.log('Even values=', results);
	   * // Even values= [ 2, 4 ]
	   * ll.clear();
	   * const findIt = (value) => (cn,pn,nn,iteration,hitCount,linkedList) => cn.getData() === value;
	   * ll.appendAll(['A','B', 'C','D']) // insert Z between B and C
	   * const [ { previousNode, currentNode, nextNode } ] = ll.find(findIt('B'),{once:true});
	   * console.log('previousNode', previousNode?.getData());
	   * // previousNode A
	   * console.log('currentNode', currentNode?.getData());
	   * // currentNode B
	   * console.log('nextNode', nextNode?.getData());
	   * // nextNode C
	   * const newNode = new Node();
	   * newNode.setData('Z');
	   * currentNode?.setNext( newNode );
	   * nextNode?.setPrev( newNode );
	   * newNode.setPrev( currentNode );
	   * newNode.setNext( nextNode );
	   * console.log('---- Forward ----');
	   * for ( let node of ll.forward ) {
	   *    console.log(node.getData());
	   * }
	   * // ---- Forward ----
	   * // A
	   * // B
	   * // Z
	   * // C
	   * // D
	   * console.log('---- Reverse ----');
	   * for ( let node of ll.reverse ) {
	   *    console.log(node.getData());
	   * }
	   * // ---- Reverse ----
	   * // D
	   * // C
	   * // Z
	   * // B
	   * // A
	   */
	  find (predicate, options = { iterator: this.forward, once: true }) {
	    // noinspection EqualityComparisonWithCoercionJS
	    const isReverse = (options) => options?.iterator?.name === 'reverse';
	    // console.log('isReverse=', options?.iterator == this.reverse );
	    // console.log('isForward=', options?.iterator == this.forward );
	    const iterator = isReverse(options) ? this.reverse : this.forward;
	    let previousNode = isReverse(options) ? this._tail : this._head;
	    // let currentNode = isReverse(options) ? this._tail : this._head
	    let nextNode = isReverse(options) ? this._tail : this._head;

	    let iteration = 0;
	    const refs = [];
	    let hitCount = 0;
	    let currentNode;
	    for (currentNode of iterator) {
	      if (predicate(currentNode, previousNode, nextNode, iteration++, hitCount, this)) {
	        hitCount++;
	        refs.push({ previousNode, currentNode, nextNode });
	      }
	      if (options?.once && hitCount !== 0) {
	        return refs
	      }
	      if (isReverse(options)) {
	        previousNode = currentNode;
	        currentNode = currentNode?.getPrev();
	        nextNode = currentNode?.getPrev();
	      } else {
	        previousNode = currentNode;
	        currentNode = currentNode?.getNext();
	        nextNode = currentNode?.getNext();
	      }
	    }
	    return refs
	  }
	}

	/**
	 * Callback, used by find to predicate nodes, in the Linked List.
	 * @callback LinkedList~LinkedListPredicate
	 * @param {null|Node} currentNode - The current Node
	 * @param {null|Node} previousNode - The previous Node
	 * @param {null|Node} nextNode - The next Node
	 * @param {number} iteration - Iteration number
	 * @param {number} hitCount - A running count of all the evaluated predicates that matched true.
	 * @param {LinkedList} scope - The LinkedList Object.
	 * @return {boolean} true indicates a match and will collect matching node(s)
	 */

	/**
	 * @typedef {Object} LinkedList~SurroundingNodes
	 * @property {null|Node} previousNode - previous node
	 * @property {null|Node} currentNode - current node
	 * @property {null|Node} nextNode - next node
	 */
	LinkedList_1 = LinkedList;
	return LinkedList_1;
}

var linkedlist;
var hasRequiredLinkedlist;

function requireLinkedlist () {
	if (hasRequiredLinkedlist) return linkedlist;
	hasRequiredLinkedlist = 1;
	const LinkedList = requireLinkedList();
	const Node = requireNode();

	linkedlist = {
	  LinkedList,
	  Node
	};
	return linkedlist;
}

var linkedlistExports = requireLinkedlist();
var index = /*@__PURE__*/getDefaultExportFromCjs(linkedlistExports);

module.exports = index;
//# sourceMappingURL=index.js.map
