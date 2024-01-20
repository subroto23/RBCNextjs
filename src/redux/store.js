const { configureStore } = require("@reduxjs/toolkit");
import { postApi } from "./services/PostsApi/PostsApiSlice";
export const store = configureStore({
  reducer: {
    [postApi.reducerPath]: postApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([postApi.middleware]),
});
