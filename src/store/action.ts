// src/store/actions.ts
import { Item } from '../interface/item';
import { SET_ITEMS, ADD_ITEM, UPDATE_ITEM, REMOVE_ITEM } from './actionTypes';

export const setItems = (items: Item[]) => ({
  type: SET_ITEMS,
  payload: items,
});

export const addItem = (item: Item) => ({
  type: ADD_ITEM,
  payload: item,
});

export const updateItem = (item: Item) => ({
  type: UPDATE_ITEM,
  payload: item,
});

export const removeItem = (id: number) => ({
  type: REMOVE_ITEM,
  payload: id,
});

// export const ItemActionTypes = {setItems, addItem, updateItem, removeItem}