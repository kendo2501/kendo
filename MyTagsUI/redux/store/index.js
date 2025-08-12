import { configureStore} from "@reduxjs/toolkit";
import TagReducer from "../reducers/TagReducer";

export const store = configureStore({
  reducer: {
    tags: TagReducer,
  },
});