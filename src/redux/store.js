const { configureStore } = require("@reduxjs/toolkit");
import { postApi } from "./services/PostsApi/PostsApiSlice";
import { marqueApiData } from "./services/marqueApi/marqueApiSlice";
import { eventApi } from "./services/EventApi/EventAPiSlice";
import { pujaCada } from "./services/pujaCada/PujaCadaSlice";
import { userAuth } from "./services/authUser/authUserSlice.js";
import { rbcCadaApi } from "./services/monthcada/monthcadaSlice";
export const store = configureStore({
  reducer: {
    [userAuth.reducerPath]: userAuth.reducer,
    [postApi.reducerPath]: postApi.reducer,
    [marqueApiData.reducerPath]: marqueApiData.reducer,
    [eventApi.reducerPath]: eventApi.reducer,
    [pujaCada.reducerPath]: pujaCada.reducer,
    [rbcCadaApi.reducerPath]: rbcCadaApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      userAuth.middleware,
      postApi.middleware,
      marqueApiData.middleware,
      eventApi.middleware,
      pujaCada.middleware,
      rbcCadaApi.middleware,
    ]),
});
