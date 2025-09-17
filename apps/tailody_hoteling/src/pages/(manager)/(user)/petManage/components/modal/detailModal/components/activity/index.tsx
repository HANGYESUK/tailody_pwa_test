// ActivityList 컴포넌트
import { Activity } from "@/pages/(manager)/(user)/petManage/type";
import ActivityListItem from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/components/activity/ActivityItem.tsx";

export interface ActivityListProps {
  activities: Activity[];
}

const ActivityList = ({ activities }: ActivityListProps) => {
  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <ActivityListItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
};

export default ActivityList;
