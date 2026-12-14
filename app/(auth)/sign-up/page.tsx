import AuthForm from "@/components/forms/AuthForm";
import AuthHeader from "@/components/forms/AuthHeader";

const SignUp = () => {
  return (
    <div className="flex flex-col gap-10">
      <AuthHeader title="Create your account" />
      <AuthForm formType="SIGN_UP" />
    </div>
  );
};

export default SignUp;
