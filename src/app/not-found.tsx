import { ButtonLink, Empty } from "@/components/ui";
export default function NotFound() {
  return <Empty title="This page doesn't exist" action={<ButtonLink href="/">Go to the dashboard</ButtonLink>}>The link may be old, or the address may have a typo.</Empty>;
}
