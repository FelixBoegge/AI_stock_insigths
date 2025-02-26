import Logo from "@/components/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

export default function SignIn() {
  return (
    <div className="inset-0 flex h-dvh flex-col items-center justify-center">
      <Card className="">
        <CardHeader>
          <Logo />
          {/* Using card description for accessibility reasons.
          I'm going to use sr-only so that it is not viewable on the front end. 
          sr-only stands for screen reader only.
          */}
          <CardDescription className="sr-only">Sign in form.</CardDescription>
        </CardHeader>
        <CardContent></CardContent>
      </Card>
    </div>
  );
}
