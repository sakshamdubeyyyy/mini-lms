import EmptyState from "../common/EmptyState";
import { Inbox } from "lucide-react";
export default function DashboardEmptyState(props) {
  return <EmptyState icon={Inbox} {...props} />;
}
