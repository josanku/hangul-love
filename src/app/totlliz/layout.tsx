import PhotoDialog from "./PhotoDialog";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}<PhotoDialog /></>;
}
