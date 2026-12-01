import { redirect } from "next/navigation";

export default function CreateWebsiteRedirectPage({ searchParams }) {
  const template = searchParams?.template;
  const target = template
    ? `/merchant/mini-website/create?template=${template}`
    : "/merchant/mini-website/create";
  redirect(target);
}

