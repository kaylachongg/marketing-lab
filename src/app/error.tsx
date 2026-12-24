"use client";
import { Button, ButtonLink, Empty } from "@/components/ui";
export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <Empty title="This page hit a problem" action={<><Button onClick={retry}>Try again</Button><ButtonLink href="/settings" variant="secondary">Export my data</ButtonLink></>}>
      Your saved progress is still in this browser. If it keeps happening, export a copy from Settings.
    </Empty>
  );
}
