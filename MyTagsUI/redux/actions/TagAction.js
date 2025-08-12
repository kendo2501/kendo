//1. Action
export const ADD_TAG = "ADD_TAG"
export const UPDATE_TAG = "UPDATE_TAG";
export const DELETE_TAG = "DELETE_TAG"
export const SEARCH_TAG_ID = "SEARCH_TAG_ID"
//2. action creator

export const AddNewTag = (tag) => {
  return {
    type: 'ADD_TAG',
    payload: tag,
  };
};

export const UpdateTag = (UpdateTag) =>({
    type: UPDATE_TAG,
    payload: UpdateTag
});

export const Deletetag = (tag) =>({
  type: DELETE_TAG,
  payload:  {id: tag} 
});

export const SearchTagId = (id) =>({
  type: SEARCH_TAG_ID,
  payload: id
});