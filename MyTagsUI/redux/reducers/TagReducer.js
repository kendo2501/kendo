import { ADD_TAG } from "../actions/TagAction";
import { UPDATE_TAG } from "../actions/TagAction";
import { DELETE_TAG } from "../actions/TagAction";
import { SEARCH_TAG_ID } from "../actions/TagAction";
//1. init state
const initialState = {
  tags: [],
  tagFound: null, 
};

//2. compute
export default function TagReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TAG:
        return {
            ...state,
            tags: [...state.tags, action.payload],
      };
    case UPDATE_TAG:
      return {
        ...state,
        tags: state.tags.map((tag) => 
          tag.id === action.payload.id 
            ? { ...tag, name: action.payload.name } 
            : tag 
        ),
      };
    case DELETE_TAG:
      return {
        ...state,
        tags: state.tags.filter(tag => tag.id !== action.payload.id)
      }
        case SEARCH_TAG_ID:
      return {
        ...state,
        tagFound: state.tags.find((tag) => tag.id === action.payload),
      };
    default:
      return state;
  }
}
