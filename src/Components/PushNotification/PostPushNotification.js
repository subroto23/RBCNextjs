"use client";
import {
  useGetAllTokensQuery,
  useGetLastPostsQuery,
} from "@/redux/services/PushNotificationApi/PushNotificationSlice";
import axios from "axios";
import LoadingSpenieer from "../LoadingSpeiner/Loading";

const PostPushNotification = () => {
  const { data, isLoading } = useGetLastPostsQuery();
  const { data: postDatas, isLoading: loader } = useGetAllTokensQuery();
  if (isLoading && loader) {
    return <LoadingSpenieer />;
  }
  const payload = data?.payload?.allNews[0];

  const headers = {
    "Content-Type": "application/json",
    Authorization:
      "key=AAAA1h5d5UE:APA91bF-rzTEoOvrbEzrxArsGDkkGp1whAtekoUf1UnTxt6YKi-ASL-vOZkuUcrwhtfnuF98x-ReLVz-Q687A2ZcinGSAgocUlF6exkqnkTa044216aPO_iDxDDjX3TbQgOqPw_j3WaI",
  };

  const fcmUrl = "https://fcm.googleapis.com/fcm/send";

  const notificationData = {
    priority: "high",
    notification: {
      title: `${payload?.title}`,
      body: `পোস্টটি করেছেন ${payload?.createdBy}`,
      icon: "https://i.ibb.co/wZH01HG/RBC-Logo.jpg",
      image: `${payload?.image}`,
      click_action: `https://rbcweb.vercel.app/post/view/${payload?._id}`,
    },
    data: {
      url: "/offers",
    },
  };

  postDatas?.tokens?.map(async (element) => {
    const sendData = { ...notificationData, to: element };
    try {
      await axios
        .post(fcmUrl, sendData, { headers })
        .then((res) => console.log(res.data, element));
    } catch (error) {
      console.log(error);
    }
  });
};
export default PostPushNotification;
