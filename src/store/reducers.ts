import { Item } from '../interface/item';
import { ADD_ITEM, REMOVE_ITEM, SET_ITEMS, UPDATE_ITEM } from './actionTypes';

const initialState: Item[] = [];

const itemReducer = (state = initialState, action: any): Item[] => {
  switch (action.type) {
    case SET_ITEMS:
      return action.payload;
    case ADD_ITEM:
      return [...state, action.payload];
    case UPDATE_ITEM:
      return state.map(item => (item.id === action.payload.id ? action.payload : item));
    case REMOVE_ITEM:
      return state.filter(item => item.id !== action.payload);
    default:
      return state;
  }
};

export default itemReducer;