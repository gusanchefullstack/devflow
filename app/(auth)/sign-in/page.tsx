import AuthForm from "@/components/forms/AuthForm";
import AuthHeader from "@/components/forms/AuthHeader";

const SignIn = () => {
  return (
    <div className="flex flex-col gap-10">
      <AuthHeader title="Sign in" />
      <AuthForm formType="SIGN_IN" />
    </div>
  );
};

export default SignIn;
