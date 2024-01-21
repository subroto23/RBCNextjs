const { configureStore } = require("@reduxjs/toolkit");
import { postApi } from "./services/PostsApi/PostsApiSlice";
import { marqueApiData } from "./services/marqueApi/marqueApiSlice";
export const store = configureStore({
  reducer: {
    [postApi.reducerPath]: postApi.reducer,
    [marqueApiData.reducerPath]: marqueApiData.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      postApi.middleware,
      marqueApiData.middleware,
    ]),
});
