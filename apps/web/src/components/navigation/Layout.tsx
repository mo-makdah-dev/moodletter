import { Navbar } from "./Navbar";
import { useStorageHealth } from "@/zustand/storage";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const issues = useStorageHealth((state) => state.issues);
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar />
      {Object.entries(issues).map(([key, message]) => <p key={key} role="alert" className="bg-red-50 text-red-800 p-4">{key}: {message}</p>)}
      <div className="w-full flex-1 min-w-0">{children}</div>
    </div>
  );
};
