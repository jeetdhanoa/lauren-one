import { notFound } from "next/navigation";
import { customerById } from "@/lib/data/customers";
import { CustomerDetail } from "./customer-detail";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = customerById(id);
  if (!customer) notFound();

  return <CustomerDetail customer={customer} />;
}
