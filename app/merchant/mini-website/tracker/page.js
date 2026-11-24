import { redirect } from "next/navigation";

export default function TrackerRedirectPage({ searchParams }) {
  const template = searchParams?.template;
  redirect(
    template
      ? `/merchant/mini-website/status?template=${template}`
      : `/merchant/mini-website/status`
  );
}
