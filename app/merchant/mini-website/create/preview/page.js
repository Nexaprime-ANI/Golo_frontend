import { redirect } from "next/navigation";

export default function CreatePreviewRedirectPage({ searchParams }) {
  const template = searchParams?.template;
  const target = template
    ? `/merchant/mini-website/preview?template=${template}`
    : "/merchant/mini-website/preview";
  redirect(target);
}
