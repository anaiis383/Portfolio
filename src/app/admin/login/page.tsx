import LoginForm from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <main className="admin-wrap">
      <h1 className="title-grad">Espace admin</h1>
      <div className="admin-card">
        <LoginForm />
      </div>
    </main>
  );
}