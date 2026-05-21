type StatusBadgeProps = {

  status: string;
};

function StatusBadge({

  status,

}: StatusBadgeProps) {

  let color = "secondary";

  if (status === "Won")
    color = "success";

  else if (status === "Lost")
    color = "danger";

  else if (
    status === "Proposal Sent"
  )
    color = "warning";

  else if (
    status === "Contacted"
  )
    color = "info";

  return (

    <span
      className={`badge bg-${color}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;