import Sidebar from "@/components/Sidebar";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-5">
      <Sidebar />
      {children}
    </div>
  );
}
