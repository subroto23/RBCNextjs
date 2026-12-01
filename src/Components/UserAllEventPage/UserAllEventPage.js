"use client";
import { useDeleteUserEventSMutation, useGetUserEventsQuery } from "@/redux/services/EventApi/EventAPiSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import ManageList from "@/Components/ui/ManageList";
import { bnDate } from "@/Components/ui/format";

const UserAllEventsPage = () => {
  const { data, isLoading, isError } = useGetUserEventsQuery();
  const [deleteEvent] = useDeleteUserEventSMutation();
  const items = (Array.isArray(data) ? data : [])
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .map((e) => ({ id: e._id, title: e.title || "শিরোনামহীন", subtitle: [bnDate(e.date), e.subtitle].filter(Boolean).join(" · ") }));
  return (
    <ManageList
      title="উৎসব সমূহ"
      subtitle="আপনার যুক্ত করা উৎসব ও অনুষ্ঠান"
      createHref="/dashboard/content?tab=new-event"
      createLabel="নতুন উৎসব"
      items={items}
      isLoading={isLoading}
      isError={isError}
      onDelete={(id) => deleteEvent(id).unwrap()}
      emptyText="আপনি এখনো কোনো উৎসব যুক্ত করেননি"
    />
  );
};

export default isNotOnlyUser(UserAllEventsPage);
