import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import LoginInForm from "../../components/common/Login";

export default function SignIn() {
  return (
    <>
      <PageMeta
        title="Admin Dashboard"
        description="Dashboard page"
      />
      <AuthLayout>
        <LoginInForm onClose={() => {}} />
      </AuthLayout>
    </>
  );
}
