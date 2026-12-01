import { configureStore } from "@reduxjs/toolkit";
import { postApi } from "./services/PostsApi/PostsApiSlice";
import { marqueApiData } from "./services/marqueApi/marqueApiSlice";
import { eventApi } from "./services/EventApi/EventAPiSlice";
import { pujaCada } from "./services/pujaCada/PujaCadaSlice";
import { userAuth } from "./services/authUser/authUserSlice.js";
import { rbcCadaApi } from "./services/monthcada/monthcadaSlice";
import { sendEmailApi } from "./services/EmailSendApi/SendEmailAPi";
import { pushNotificationApi } from "./services/PushNotificationApi/PushNotificationSlice";
import { bannerImageApi } from "./services/bannerImage/bannerImageSlice";
import { SpendsApi } from "./services/spends/spendsApi";
import { earnsApi } from "./services/earns/earnsApi";
import { duesApi } from "./services/dues/duesApi";
import { UpcommingApi } from "./services/upcomming/UpcommingApi";
import { appsTopBannerApi } from "./services/bannerImage/appsTopBanner";
import { appsBottomBannerApi } from "./services/bannerImage/appsBottomBannerApi";
import { googleMeetApi } from "./services/googelMeet/googleMeetApiSlice";
import { villagePeople } from "./services/villagePeople/villagePeople";

export const store = configureStore({
  reducer: {
    [userAuth.reducerPath]: userAuth.reducer,
    [postApi.reducerPath]: postApi.reducer,
    [marqueApiData.reducerPath]: marqueApiData.reducer,
    [eventApi.reducerPath]: eventApi.reducer,
    [pujaCada.reducerPath]: pujaCada.reducer,
    [rbcCadaApi.reducerPath]: rbcCadaApi.reducer,
    [sendEmailApi.reducerPath]: sendEmailApi.reducer,
    [pushNotificationApi.reducerPath]: pushNotificationApi.reducer,
    [bannerImageApi.reducerPath]: bannerImageApi.reducer,
    [SpendsApi.reducerPath]: SpendsApi.reducer,
    [earnsApi.reducerPath]: earnsApi.reducer,
    [UpcommingApi.reducerPath]: UpcommingApi.reducer,
    [duesApi.reducerPath]: duesApi.reducer,
    [appsTopBannerApi.reducerPath]: appsTopBannerApi.reducer,
    [appsBottomBannerApi.reducerPath]: appsBottomBannerApi.reducer,
    [googleMeetApi.reducerPath]: googleMeetApi.reducer,
    [villagePeople.reducerPath]: villagePeople.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      userAuth.middleware,
      postApi.middleware,
      marqueApiData.middleware,
      eventApi.middleware,
      pujaCada.middleware,
      rbcCadaApi.middleware,
      sendEmailApi.middleware,
      pushNotificationApi.middleware,
      bannerImageApi.middleware,
      SpendsApi.middleware,
      earnsApi.middleware,
      duesApi.middleware,
      UpcommingApi.middleware,
      appsTopBannerApi.middleware,
      appsBottomBannerApi.middleware,
      googleMeetApi.middleware,
      villagePeople.middleware,
    ]),
});

const allApis = [userAuth, postApi, marqueApiData, eventApi, pujaCada, rbcCadaApi, sendEmailApi, pushNotificationApi, bannerImageApi, SpendsApi, earnsApi, duesApi, UpcommingApi, appsTopBannerApi, appsBottomBannerApi, googleMeetApi, villagePeople];

/** Clears every cached response, e.g. after login/logout so roles are re-read. */
export const resetApiCaches = () => {
  allApis.forEach((api) => store.dispatch(api.util.resetApiState()));
};
