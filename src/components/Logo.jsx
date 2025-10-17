import { SportsEsportsOutlined } from "@mui/icons-material";

export function Logo({ ...props }) {
  return (
    <div className="bg-sky-700 p-1.5 rounded-lg">
      <SportsEsportsOutlined {...props} />
    </div>
  );
}
