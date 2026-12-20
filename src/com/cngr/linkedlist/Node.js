/*
 * Copyright (c) 2021, Philip A Senger (https://github.com/psenger/linked-list/blob/main/LICENSE)
 */

'use strict'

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
    this._data = props?.data || null
    this._next = props?.next || null
    this._prev = props?.prev || null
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
    this._data = data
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
    this._next = node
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
    this._prev = node
  }
}

module.exports = Node
