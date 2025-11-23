//import Navbar from "components/Navbar";
import Navbar from "@/components/Navbar";

export default function UserLayout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ padding: 20 }}>{children}</main>
    </>
  );
}
