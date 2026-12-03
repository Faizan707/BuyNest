import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Join BuyNest"
      subtitle="Create a buyer account or open a seller store."
      footer={
        <p>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-leaf underline-offset-2 hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
