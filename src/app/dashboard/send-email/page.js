import PushNotification from "@/Components/Form/PushNotification";
import EventsComponents from "@/Components/SmsComponents/EventsComponents";
import MonthDuesComponents from "@/Components/SmsComponents/MonthDuesComponents";

const SmsSendingComponent = () => {
  return (
    <div>
      <EventsComponents />
      <MonthDuesComponents />
      <PushNotification />
    </div>
  );
};

export default SmsSendingComponent;
